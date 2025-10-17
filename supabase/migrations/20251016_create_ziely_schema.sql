-- ============================================================================
-- PASO 6: Crear Schema y Tablas de Ziely Platform
-- ============================================================================
-- Esta migration crea todas las tablas principales del proyecto
-- Fecha: 16 de Octubre, 2025

-- ============================================================================
-- 1. TABLA: profiles
-- ============================================================================
-- Almacena información de usuarios en la aplicación
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT auth.uid(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
  
  -- Información básica
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  
  -- Rol y permisos
  role TEXT NOT NULL DEFAULT 'developer' CHECK (role IN ('admin', 'client', 'developer')),
  
  -- Metadata flexible
  metadata JSONB,
  
  FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE,
  UNIQUE(email)
);

-- Índices
CREATE INDEX idx_profiles_role ON public.profiles(role);
CREATE INDEX idx_profiles_created_at ON public.profiles(created_at DESC);

-- ============================================================================
-- 2. TABLA: companies
-- ============================================================================
-- Almacena información de empresas (clientes)
CREATE TABLE IF NOT EXISTS public.companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
  
  -- Información de empresa
  name TEXT NOT NULL,
  description TEXT,
  logo_url TEXT,
  website TEXT,
  
  -- Propietario
  owner_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  
  -- Metadata flexible
  metadata JSONB,
  
  UNIQUE(name)
);

-- Índices
CREATE INDEX idx_companies_owner_id ON public.companies(owner_id);
CREATE INDEX idx_companies_created_at ON public.companies(created_at DESC);

-- ============================================================================
-- 3. TABLA: developers
-- ============================================================================
-- Almacena perfiles de desarrolladores
CREATE TABLE IF NOT EXISTS public.developers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
  
  -- Referencia a usuario
  user_id UUID NOT NULL UNIQUE REFERENCES public.profiles(id) ON DELETE CASCADE,
  
  -- Información profesional
  bio TEXT,
  skills TEXT[] DEFAULT ARRAY[]::TEXT[],
  portfolio_url TEXT,
  hourly_rate DECIMAL(10, 2),
  
  -- Rating
  rating DECIMAL(3, 2) DEFAULT 0,
  total_reviews INTEGER DEFAULT 0,
  
  -- Metadata flexible
  metadata JSONB,
  
  CHECK (hourly_rate > 0),
  CHECK (rating >= 0 AND rating <= 5)
);

-- Índices
CREATE INDEX idx_developers_user_id ON public.developers(user_id);
CREATE INDEX idx_developers_rating ON public.developers(rating DESC);
CREATE INDEX idx_developers_created_at ON public.developers(created_at DESC);

-- ============================================================================
-- 4. TABLA: projects
-- ============================================================================
-- Almacena proyectos creados por empresas
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
  
  -- Información del proyecto
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  budget DECIMAL(12, 2) NOT NULL,
  deadline TIMESTAMP WITH TIME ZONE,
  
  -- Estado
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'completed', 'closed')),
  
  -- Metadata flexible
  metadata JSONB,
  
  CHECK (budget > 0)
);

-- Índices
CREATE INDEX idx_projects_company_id ON public.projects(company_id);
CREATE INDEX idx_projects_status ON public.projects(status);
CREATE INDEX idx_projects_created_at ON public.projects(created_at DESC);

-- ============================================================================
-- 5. TABLA: applications
-- ============================================================================
-- Almacena solicitudes de desarrolladores a proyectos
CREATE TABLE IF NOT EXISTS public.applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
  
  -- Referencias
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  developer_id UUID NOT NULL REFERENCES public.developers(id) ON DELETE CASCADE,
  
  -- Propuesta
  proposal_text TEXT NOT NULL,
  proposed_price DECIMAL(12, 2),
  proposed_duration_days INTEGER,
  
  -- Estado
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected', 'withdrawn')),
  
  -- Metadata flexible
  metadata JSONB,
  
  UNIQUE(project_id, developer_id),
  CHECK (proposed_price > 0),
  CHECK (proposed_duration_days > 0)
);

-- Índices
CREATE INDEX idx_applications_project_id ON public.applications(project_id);
CREATE INDEX idx_applications_developer_id ON public.applications(developer_id);
CREATE INDEX idx_applications_status ON public.applications(status);
CREATE INDEX idx_applications_created_at ON public.applications(created_at DESC);

-- ============================================================================
-- 6. TABLA: transactions
-- ============================================================================
-- Almacena transacciones de pago
CREATE TABLE IF NOT EXISTS public.transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
  
  -- Referencias
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  developer_id UUID NOT NULL REFERENCES public.developers(id) ON DELETE CASCADE,
  
  -- Información de pago
  amount DECIMAL(12, 2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
  payment_method TEXT,
  transaction_id TEXT UNIQUE,
  
  -- Metadata flexible
  metadata JSONB,
  
  CHECK (amount > 0)
);

-- Índices
CREATE INDEX idx_transactions_project_id ON public.transactions(project_id);
CREATE INDEX idx_transactions_developer_id ON public.transactions(developer_id);
CREATE INDEX idx_transactions_status ON public.transactions(status);
CREATE INDEX idx_transactions_created_at ON public.transactions(created_at DESC);

-- ============================================================================
-- 7. TRIGGERS: Actualizar updated_at automáticamente
-- ============================================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Aplicar triggers a todas las tablas
DO $$
DECLARE
  table_name TEXT;
BEGIN
  FOR table_name IN 
    SELECT unnest(ARRAY['profiles', 'companies', 'developers', 'projects', 'applications', 'transactions'])
  LOOP
    EXECUTE 'CREATE TRIGGER ' || table_name || '_updated_at_trigger
             BEFORE UPDATE ON public.' || table_name || '
             FOR EACH ROW
             EXECUTE FUNCTION update_updated_at_column()';
  END LOOP;
END $$;

-- ============================================================================
-- 8. ROW LEVEL SECURITY (RLS)
-- ============================================================================

-- Habilitar RLS en todas las tablas
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.developers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- PROFILES - RLS Policies
-- ============================================================================

-- Todos pueden ver perfiles públicos
CREATE POLICY "Profiles are viewable by everyone"
  ON public.profiles FOR SELECT
  USING (true);

-- Los usuarios pueden actualizar su propio perfil
CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Solo admins pueden insertar (cuando se crea un usuario)
CREATE POLICY "Service role can insert profiles"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.role() = 'service_role');

-- Solo admins pueden eliminar
CREATE POLICY "Service role can delete profiles"
  ON public.profiles FOR DELETE
  USING (auth.role() = 'service_role');

-- ============================================================================
-- COMPANIES - RLS Policies
-- ============================================================================

-- Todos pueden ver empresas
CREATE POLICY "Companies are viewable by everyone"
  ON public.companies FOR SELECT
  USING (true);

-- Dueños de empresas pueden actualizar
CREATE POLICY "Company owners can update own company"
  ON public.companies FOR UPDATE
  USING (auth.uid() = owner_id)
  WITH CHECK (auth.uid() = owner_id);

-- Solo el dueño puede insertar empresas
CREATE POLICY "Users can create companies"
  ON public.companies FOR INSERT
  WITH CHECK (auth.uid() = owner_id);

-- Solo el dueño puede eliminar
CREATE POLICY "Company owners can delete own company"
  ON public.companies FOR DELETE
  USING (auth.uid() = owner_id);

-- ============================================================================
-- DEVELOPERS - RLS Policies
-- ============================================================================

-- Todos pueden ver desarrolladores
CREATE POLICY "Developers are viewable by everyone"
  ON public.developers FOR SELECT
  USING (true);

-- Los desarrolladores pueden actualizar su propio perfil
CREATE POLICY "Developers can update own profile"
  ON public.developers FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Los usuarios pueden crear su perfil de desarrollador
CREATE POLICY "Users can create developer profile"
  ON public.developers FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Los desarrolladores pueden eliminar su perfil
CREATE POLICY "Developers can delete own profile"
  ON public.developers FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================================================
-- PROJECTS - RLS Policies
-- ============================================================================

-- Todos pueden ver proyectos abiertos
CREATE POLICY "Projects are viewable by everyone"
  ON public.projects FOR SELECT
  USING (true);

-- Dueños de empresas pueden actualizar sus proyectos
CREATE POLICY "Company owners can update own projects"
  ON public.projects FOR UPDATE
  USING (
    auth.uid() IN (
      SELECT owner_id FROM public.companies WHERE id = company_id
    )
  )
  WITH CHECK (
    auth.uid() IN (
      SELECT owner_id FROM public.companies WHERE id = company_id
    )
  );

-- Dueños de empresas pueden crear proyectos
CREATE POLICY "Company owners can create projects"
  ON public.projects FOR INSERT
  WITH CHECK (
    auth.uid() IN (
      SELECT owner_id FROM public.companies WHERE id = company_id
    )
  );

-- Dueños pueden eliminar sus proyectos
CREATE POLICY "Company owners can delete own projects"
  ON public.projects FOR DELETE
  USING (
    auth.uid() IN (
      SELECT owner_id FROM public.companies WHERE id = company_id
    )
  );

-- ============================================================================
-- APPLICATIONS - RLS Policies
-- ============================================================================

-- Todos pueden ver aplicaciones
CREATE POLICY "Applications are viewable by everyone"
  ON public.applications FOR SELECT
  USING (true);

-- Desarrolladores pueden crear aplicaciones
CREATE POLICY "Developers can create applications"
  ON public.applications FOR INSERT
  WITH CHECK (
    auth.uid() IN (
      SELECT user_id FROM public.developers WHERE id = developer_id
    )
  );

-- Desarrolladores pueden actualizar sus aplicaciones
CREATE POLICY "Developers can update own applications"
  ON public.applications FOR UPDATE
  USING (
    auth.uid() IN (
      SELECT user_id FROM public.developers WHERE id = developer_id
    )
  )
  WITH CHECK (
    auth.uid() IN (
      SELECT user_id FROM public.developers WHERE id = developer_id
    )
  );

-- Desarrolladores pueden eliminar sus aplicaciones
CREATE POLICY "Developers can delete own applications"
  ON public.applications FOR DELETE
  USING (
    auth.uid() IN (
      SELECT user_id FROM public.developers WHERE id = developer_id
    )
  );

-- ============================================================================
-- TRANSACTIONS - RLS Policies
-- ============================================================================

-- Users can view their own transactions
CREATE POLICY "Users can view own transactions"
  ON public.transactions FOR SELECT
  USING (
    auth.uid() IN (
      SELECT user_id FROM public.developers WHERE id = developer_id
    )
    OR
    auth.uid() IN (
      SELECT owner_id FROM public.companies WHERE id = (
        SELECT company_id FROM public.projects WHERE id = project_id
      )
    )
  );

-- Only service role can create transactions
CREATE POLICY "Service role can create transactions"
  ON public.transactions FOR INSERT
  WITH CHECK (auth.role() = 'service_role');

-- Only service role can update transactions
CREATE POLICY "Service role can update transactions"
  ON public.transactions FOR UPDATE
  USING (auth.role() = 'service_role')
  WITH CHECK (auth.role() = 'service_role');
