-- PASO 9: OAuth Providers - Agregamos tabla para guardar proveedores OAuth
-- Fecha: 16 de Octubre, 2025

-- 1. Crear tabla: oauth_providers
-- Guarda información de cada proveedor OAuth configurado
CREATE TABLE IF NOT EXISTS oauth_providers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  provider_type VARCHAR(50) NOT NULL, -- 'google', 'github', 'facebook'
  provider_user_id VARCHAR(255) NOT NULL, -- ID que proporciona Google/GitHub
  provider_email VARCHAR(255),
  provider_name VARCHAR(255),
  access_token TEXT,
  refresh_token TEXT,
  token_expires_at TIMESTAMP,
  
  -- Metadata y timestamps
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  
  -- Constraints
  UNIQUE(user_id, provider_type),
  UNIQUE(provider_type, provider_user_id),
  CONSTRAINT valid_provider_type CHECK (
    provider_type IN ('google', 'github', 'facebook', 'microsoft')
  )
);

-- Índices para queries rápidas
CREATE INDEX IF NOT EXISTS idx_oauth_providers_user_id ON oauth_providers(user_id);
CREATE INDEX IF NOT EXISTS idx_oauth_providers_provider ON oauth_providers(provider_type);
CREATE INDEX IF NOT EXISTS idx_oauth_providers_provider_user_id ON oauth_providers(provider_user_id);
CREATE INDEX IF NOT EXISTS idx_oauth_providers_provider_email ON oauth_providers(provider_email);

-- 2. Row Level Security (RLS) para oauth_providers
ALTER TABLE oauth_providers ENABLE ROW LEVEL SECURITY;

-- Los usuarios solo pueden ver sus propios proveedores
CREATE POLICY "Users can view their own OAuth providers"
  ON oauth_providers
  FOR SELECT
  USING (auth.uid() = user_id);

-- Los usuarios solo pueden insertar proveedores para sí mismos
CREATE POLICY "Users can insert their own OAuth providers"
  ON oauth_providers
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Los usuarios solo pueden actualizar sus propios proveedores
CREATE POLICY "Users can update their own OAuth providers"
  ON oauth_providers
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Los usuarios pueden eliminar sus propios proveedores
CREATE POLICY "Users can delete their own OAuth providers"
  ON oauth_providers
  FOR DELETE
  USING (auth.uid() = user_id);

-- 3. Modificar tabla profiles para agregar campos OAuth
-- Agregamos campo para marcar si el usuario usa OAuth como login principal
ALTER TABLE profiles
  ADD COLUMN IF NOT EXISTS oauth_provider VARCHAR(50),
  ADD COLUMN IF NOT EXISTS last_oauth_login TIMESTAMP;

-- 4. Crear función para actualizar `updated_at`
CREATE OR REPLACE FUNCTION update_oauth_providers_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger para actualizar timestamp
DROP TRIGGER IF EXISTS update_oauth_providers_timestamp_trigger ON oauth_providers;
CREATE TRIGGER update_oauth_providers_timestamp_trigger
  BEFORE UPDATE ON oauth_providers
  FOR EACH ROW
  EXECUTE FUNCTION update_oauth_providers_timestamp();

-- 5. Crear función para obtener proveedor primario de un usuario
CREATE OR REPLACE FUNCTION get_user_primary_oauth_provider(user_id UUID)
RETURNS TABLE (
  provider_type VARCHAR,
  provider_name VARCHAR,
  provider_email VARCHAR
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    op.provider_type,
    op.provider_name,
    op.provider_email
  FROM oauth_providers op
  WHERE op.user_id = get_user_primary_oauth_provider.user_id
  ORDER BY op.created_at DESC
  LIMIT 1;
END;
$$ LANGUAGE plpgsql;

-- 6. Crear función para conectar cuenta OAuth
CREATE OR REPLACE FUNCTION connect_oauth_provider(
  p_user_id UUID,
  p_provider_type VARCHAR,
  p_provider_user_id VARCHAR,
  p_provider_email VARCHAR,
  p_provider_name VARCHAR,
  p_access_token TEXT,
  p_refresh_token TEXT,
  p_token_expires_at TIMESTAMP
)
RETURNS oauth_providers AS $$
DECLARE
  v_provider oauth_providers;
BEGIN
  INSERT INTO oauth_providers (
    user_id,
    provider_type,
    provider_user_id,
    provider_email,
    provider_name,
    access_token,
    refresh_token,
    token_expires_at
  ) VALUES (
    p_user_id,
    p_provider_type,
    p_provider_user_id,
    p_provider_email,
    p_provider_name,
    p_access_token,
    p_refresh_token,
    p_token_expires_at
  )
  ON CONFLICT (user_id, provider_type)
  DO UPDATE SET
    provider_user_id = EXCLUDED.provider_user_id,
    provider_email = EXCLUDED.provider_email,
    provider_name = EXCLUDED.provider_name,
    access_token = EXCLUDED.access_token,
    refresh_token = EXCLUDED.refresh_token,
    token_expires_at = EXCLUDED.token_expires_at,
    updated_at = NOW()
  RETURNING * INTO v_provider;
  
  RETURN v_provider;
END;
$$ LANGUAGE plpgsql;

-- 7. Crear tabla para almacenar OAuth states (seguridad)
-- Previene CSRF attacks en el flujo OAuth
CREATE TABLE IF NOT EXISTS oauth_states (
  state_token VARCHAR(255) PRIMARY KEY,
  provider_type VARCHAR(50) NOT NULL,
  redirect_uri VARCHAR(500),
  created_at TIMESTAMP DEFAULT NOW(),
  expires_at TIMESTAMP NOT NULL,
  used BOOLEAN DEFAULT FALSE,
  
  CONSTRAINT valid_provider CHECK (
    provider_type IN ('google', 'github', 'facebook', 'microsoft')
  )
);

-- Índices para oauth_states
CREATE INDEX IF NOT EXISTS idx_oauth_states_expires_at ON oauth_states(expires_at);
CREATE INDEX IF NOT EXISTS idx_oauth_states_provider ON oauth_states(provider_type);

-- 8. Crear tabla para almacenar OAuth config
-- (clientes OAuth registrados, urls de callback, etc)
CREATE TABLE IF NOT EXISTS oauth_config (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_type VARCHAR(50) NOT NULL UNIQUE,
  client_id VARCHAR(255) NOT NULL,
  client_secret_encrypted VARCHAR(500),
  redirect_uris TEXT[] NOT NULL, -- array de URIs permitidas
  scopes TEXT[] NOT NULL, -- scopes solicitados
  is_enabled BOOLEAN DEFAULT FALSE,
  
  -- Metadata
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  
  CONSTRAINT valid_provider CHECK (
    provider_type IN ('google', 'github', 'facebook', 'microsoft')
  )
);

-- Índices para oauth_config
CREATE INDEX IF NOT EXISTS idx_oauth_config_provider ON oauth_config(provider_type);
CREATE INDEX IF NOT EXISTS idx_oauth_config_enabled ON oauth_config(is_enabled);

-- RLS para oauth_config (solo admin puede ver)
ALTER TABLE oauth_config ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Only admins can view OAuth config"
  ON oauth_config
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid()
      AND role = 'admin'
    )
  );

-- 9. Crear función para generar estado OAuth seguro
CREATE OR REPLACE FUNCTION generate_oauth_state(
  p_provider_type VARCHAR,
  p_expires_in_seconds INT DEFAULT 600
)
RETURNS VARCHAR AS $$
DECLARE
  v_state_token VARCHAR(255);
BEGIN
  v_state_token := encode(gen_random_bytes(32), 'hex');
  
  INSERT INTO oauth_states (
    state_token,
    provider_type,
    expires_at
  ) VALUES (
    v_state_token,
    p_provider_type,
    NOW() + INTERVAL '1 second' * p_expires_in_seconds
  );
  
  RETURN v_state_token;
END;
$$ LANGUAGE plpgsql;

-- 10. Crear función para verificar estado OAuth
CREATE OR REPLACE FUNCTION verify_oauth_state(
  p_state_token VARCHAR
)
RETURNS TABLE (
  is_valid BOOLEAN,
  provider_type VARCHAR
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    CASE WHEN (
      os.state_token = p_state_token
      AND os.expires_at > NOW()
      AND os.used = FALSE
    ) THEN TRUE ELSE FALSE END as is_valid,
    os.provider_type
  FROM oauth_states os
  WHERE os.state_token = p_state_token;
  
  -- Marcar como usado
  UPDATE oauth_states
  SET used = TRUE
  WHERE state_token = p_state_token;
END;
$$ LANGUAGE plpgsql;

-- Índices útiles adicionales
CREATE INDEX IF NOT EXISTS idx_profiles_oauth_provider ON profiles(oauth_provider);

-- Comentarios para documentación
COMMENT ON TABLE oauth_providers IS 'Tabla para guardar conexiones OAuth de usuarios';
COMMENT ON TABLE oauth_states IS 'Tabla para almacenar estados OAuth (CSRF protection)';
COMMENT ON TABLE oauth_config IS 'Configuración de proveedores OAuth';
COMMENT ON COLUMN oauth_providers.provider_type IS 'Tipo de proveedor: google, github, facebook, microsoft';
COMMENT ON COLUMN oauth_providers.access_token IS 'Token de acceso del proveedor (encriptado en producción)';
COMMENT ON FUNCTION connect_oauth_provider(UUID, VARCHAR, VARCHAR, VARCHAR, VARCHAR, TEXT, TEXT, TIMESTAMP) IS 'Conecta o actualiza una cuenta OAuth para un usuario';
COMMENT ON FUNCTION generate_oauth_state(VARCHAR, INT) IS 'Genera un token de estado seguro para OAuth flow';
COMMENT ON FUNCTION verify_oauth_state(VARCHAR) IS 'Verifica y valida un token de estado OAuth';
