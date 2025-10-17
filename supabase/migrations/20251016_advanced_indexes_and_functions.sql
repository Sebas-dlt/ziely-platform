-- ============================================================================
-- PASO 6: Índices Avanzados para Optimización de Queries
-- ============================================================================
-- Esta migration agrega índices compuestos y de texto completo
-- Fecha: 16 de Octubre, 2025

-- ============================================================================
-- 1. Índices Compuestos
-- ============================================================================

-- Para búsqueda rápida de proyectos por empresa y estado
CREATE INDEX IF NOT EXISTS idx_projects_company_status 
ON public.projects(company_id, status);

-- Para búsqueda de aplicaciones por proyecto y estado
CREATE INDEX IF NOT EXISTS idx_applications_project_status 
ON public.applications(project_id, status);

-- Para búsqueda de desarrolladores por rol y rating
CREATE INDEX IF NOT EXISTS idx_developers_rating_created 
ON public.developers(rating DESC, created_at DESC);

-- Para búsqueda de transacciones por proyecto y estado
CREATE INDEX IF NOT EXISTS idx_transactions_project_status 
ON public.transactions(project_id, status);

-- ============================================================================
-- 2. Índices de Búsqueda de Texto Completo
-- ============================================================================

-- Crear vector de búsqueda en proyectos
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS search_vector tsvector;

CREATE INDEX IF NOT EXISTS idx_projects_search 
ON public.projects USING GIN(search_vector);

-- Trigger para actualizar search_vector en projects
CREATE OR REPLACE FUNCTION update_projects_search_vector()
RETURNS TRIGGER AS $$
BEGIN
  NEW.search_vector := to_tsvector('english', 
    COALESCE(NEW.title, '') || ' ' ||
    COALESCE(NEW.description, '')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS projects_search_trigger ON public.projects;
CREATE TRIGGER projects_search_trigger
BEFORE INSERT OR UPDATE ON public.projects
FOR EACH ROW
EXECUTE FUNCTION update_projects_search_vector();

-- Crear vector de búsqueda en developers
ALTER TABLE public.developers ADD COLUMN IF NOT EXISTS search_vector tsvector;

CREATE INDEX IF NOT EXISTS idx_developers_search 
ON public.developers USING GIN(search_vector);

-- Trigger para actualizar search_vector en developers
CREATE OR REPLACE FUNCTION update_developers_search_vector()
RETURNS TRIGGER AS $$
BEGIN
  NEW.search_vector := to_tsvector('english',
    COALESCE(NEW.bio, '') || ' ' ||
    array_to_string(COALESCE(NEW.skills, ARRAY[]::TEXT[]), ', ')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS developers_search_trigger ON public.developers;
CREATE TRIGGER developers_search_trigger
BEFORE INSERT OR UPDATE ON public.developers
FOR EACH ROW
EXECUTE FUNCTION update_developers_search_vector();

-- ============================================================================
-- 3. Índices Parciales (Filtered Indexes)
-- ============================================================================

-- Índice solo para proyectos abiertos (optimiza búsquedas comunes)
CREATE INDEX IF NOT EXISTS idx_projects_open 
ON public.projects(created_at DESC)
WHERE status = 'open';

-- Índice solo para aplicaciones pendientes
CREATE INDEX IF NOT EXISTS idx_applications_pending 
ON public.applications(created_at DESC)
WHERE status = 'pending';

-- Índice solo para transacciones pendientes
CREATE INDEX IF NOT EXISTS idx_transactions_pending 
ON public.transactions(created_at DESC)
WHERE status = 'pending';

-- ============================================================================
-- 4. Vistas para Queries Comunes
-- ============================================================================

-- Vista: Proyectos con información del dueño
CREATE OR REPLACE VIEW public.v_projects_with_owner AS
SELECT 
  p.*,
  c.name AS company_name,
  c.logo_url AS company_logo,
  prof.full_name AS owner_name,
  prof.email AS owner_email
FROM public.projects p
LEFT JOIN public.companies c ON p.company_id = c.id
LEFT JOIN public.profiles prof ON c.owner_id = prof.id;

-- Vista: Aplicaciones con información del desarrollador
CREATE OR REPLACE VIEW public.v_applications_with_developer AS
SELECT 
  a.*,
  d.user_id,
  d.rating,
  d.hourly_rate,
  prof.full_name AS developer_name,
  prof.email AS developer_email,
  prof.avatar_url AS developer_avatar
FROM public.applications a
LEFT JOIN public.developers d ON a.developer_id = d.id
LEFT JOIN public.profiles prof ON d.user_id = prof.id;

-- Vista: Proyectos con estadísticas
CREATE OR REPLACE VIEW public.v_projects_stats AS
SELECT 
  p.id,
  p.title,
  p.company_id,
  p.status,
  COUNT(DISTINCT a.id) AS total_applications,
  COUNT(DISTINCT CASE WHEN a.status = 'accepted' THEN a.id END) AS accepted_applications,
  AVG(CASE WHEN a.status = 'accepted' THEN a.proposed_price END) AS avg_accepted_price
FROM public.projects p
LEFT JOIN public.applications a ON p.id = a.project_id
GROUP BY p.id, p.title, p.company_id, p.status;

-- Vista: Desarrolladores con estadísticas
CREATE OR REPLACE VIEW public.v_developers_stats AS
SELECT 
  d.id,
  d.user_id,
  d.rating,
  COUNT(DISTINCT a.id) AS total_applications,
  COUNT(DISTINCT CASE WHEN a.status = 'accepted' THEN a.id END) AS completed_projects,
  SUM(CASE WHEN t.status = 'completed' THEN t.amount ELSE 0 END) AS total_earnings
FROM public.developers d
LEFT JOIN public.applications a ON d.id = a.developer_id
LEFT JOIN public.transactions t ON a.project_id = t.project_id AND d.id = t.developer_id
GROUP BY d.id, d.user_id, d.rating;

-- ============================================================================
-- 5. Funciones Útiles
-- ============================================================================

-- Función: Obtener perfil del usuario con role
CREATE OR REPLACE FUNCTION public.get_user_with_role(user_id UUID)
RETURNS TABLE (
  id UUID,
  email TEXT,
  full_name TEXT,
  role TEXT,
  avatar_url TEXT
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    p.id,
    p.email,
    p.full_name,
    p.role,
    p.avatar_url
  FROM public.profiles p
  WHERE p.id = user_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Función: Obtener proyectos activos de una empresa
CREATE OR REPLACE FUNCTION public.get_active_projects(company_id UUID)
RETURNS TABLE (
  id UUID,
  title TEXT,
  description TEXT,
  budget DECIMAL,
  status TEXT,
  deadline TIMESTAMP WITH TIME ZONE
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    p.id,
    p.title,
    p.description,
    p.budget,
    p.status,
    p.deadline
  FROM public.projects p
  WHERE p.company_id = company_id
    AND p.status IN ('open', 'in_progress')
  ORDER BY p.created_at DESC;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Función: Calcular total de ingresos de un desarrollador
CREATE OR REPLACE FUNCTION public.get_developer_earnings(developer_id UUID)
RETURNS DECIMAL AS $$
DECLARE
  total_earnings DECIMAL;
BEGIN
  SELECT COALESCE(SUM(amount), 0)
  INTO total_earnings
  FROM public.transactions t
  WHERE t.developer_id = developer_id
    AND t.status = 'completed';
  
  RETURN total_earnings;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================================================
-- 6. Políticas RLS Adicionales Avanzadas
-- ============================================================================

-- Permitir que los admins vean y modifiquen todo
CREATE POLICY "Admins can do everything on profiles"
  ON public.profiles
  FOR ALL
  USING (
    (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin'
  )
  WITH CHECK (
    (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin'
  );

-- Permitir que los dueños de empresas vean las aplicaciones de sus proyectos
CREATE POLICY "Company owners can view project applications"
  ON public.applications FOR SELECT
  USING (
    auth.uid() IN (
      SELECT owner_id FROM public.companies 
      WHERE id = (SELECT company_id FROM public.projects WHERE id = project_id)
    )
  );

-- Permitir que los dueños de empresas acepten/rechacen aplicaciones
CREATE POLICY "Company owners can manage applications"
  ON public.applications FOR UPDATE
  USING (
    auth.uid() IN (
      SELECT owner_id FROM public.companies 
      WHERE id = (SELECT company_id FROM public.projects WHERE id = project_id)
    )
  )
  WITH CHECK (
    auth.uid() IN (
      SELECT owner_id FROM public.companies 
      WHERE id = (SELECT company_id FROM public.projects WHERE id = project_id)
    )
  );
