# PASO 6: Database Migrations y RLS Policies ✅

**Fecha**: 16 de Octubre, 2025  
**Estado**: ✅ COMPLETADO

## 📁 Estructura Creada

```
supabase/migrations/
├── 20251016_create_ziely_schema.sql              ✅ Tablas principales + RLS
└── 20251016_advanced_indexes_and_functions.sql   ✅ Índices, vistas y funciones
```

## 📋 Migration 1: Crear Schema y RLS

### Tablas Creadas

#### 1. **profiles** - Perfiles de usuarios
```typescript
{
  id: UUID (PK, referencia a auth.users)
  created_at: TIMESTAMP
  updated_at: TIMESTAMP (auto-actualizado)
  email: TEXT (UNIQUE)
  full_name: TEXT
  avatar_url: TEXT
  role: 'admin' | 'client' | 'developer'
  metadata: JSONB
}
```

#### 2. **companies** - Empresas/Clientes
```typescript
{
  id: UUID (PK)
  created_at: TIMESTAMP
  updated_at: TIMESTAMP
  name: TEXT (UNIQUE)
  description: TEXT
  logo_url: TEXT
  website: TEXT
  owner_id: UUID (FK → profiles)
  metadata: JSONB
}
```

#### 3. **developers** - Perfiles de desarrolladores
```typescript
{
  id: UUID (PK)
  created_at: TIMESTAMP
  updated_at: TIMESTAMP
  user_id: UUID (UNIQUE FK → profiles)
  bio: TEXT
  skills: TEXT[] (array de skills)
  portfolio_url: TEXT
  hourly_rate: DECIMAL
  rating: DECIMAL (0-5)
  total_reviews: INTEGER
  metadata: JSONB
}
```

#### 4. **projects** - Proyectos
```typescript
{
  id: UUID (PK)
  created_at: TIMESTAMP
  updated_at: TIMESTAMP
  company_id: UUID (FK → companies)
  title: TEXT
  description: TEXT
  budget: DECIMAL (> 0)
  deadline: TIMESTAMP
  status: 'open' | 'in_progress' | 'completed' | 'closed'
  metadata: JSONB
}
```

#### 5. **applications** - Solicitudes de desarrolladores
```typescript
{
  id: UUID (PK)
  created_at: TIMESTAMP
  updated_at: TIMESTAMP
  project_id: UUID (FK → projects)
  developer_id: UUID (FK → developers)
  proposal_text: TEXT
  proposed_price: DECIMAL
  proposed_duration_days: INTEGER
  status: 'pending' | 'accepted' | 'rejected' | 'withdrawn'
  metadata: JSONB
}
```

#### 6. **transactions** - Pagos
```typescript
{
  id: UUID (PK)
  created_at: TIMESTAMP
  updated_at: TIMESTAMP
  project_id: UUID (FK → projects)
  developer_id: UUID (FK → developers)
  amount: DECIMAL (> 0)
  status: 'pending' | 'completed' | 'failed' | 'refunded'
  payment_method: TEXT
  transaction_id: TEXT (UNIQUE)
  metadata: JSONB
}
```

## 🔒 Row Level Security (RLS) Policies

### PROFILES RLS

```sql
✅ "Profiles are viewable by everyone"
   - SELECT: true (todos pueden ver)

✅ "Users can update own profile"
   - UPDATE: auth.uid() = id (solo el usuario puede actualizar su perfil)

✅ "Service role can insert profiles"
   - INSERT: auth.role() = 'service_role' (solo el servidor puede crear usuarios)

✅ "Service role can delete profiles"
   - DELETE: auth.role() = 'service_role'
```

### COMPANIES RLS

```sql
✅ "Companies are viewable by everyone"
   - SELECT: true

✅ "Company owners can update own company"
   - UPDATE: auth.uid() = owner_id

✅ "Users can create companies"
   - INSERT: auth.uid() = owner_id

✅ "Company owners can delete own company"
   - DELETE: auth.uid() = owner_id
```

### DEVELOPERS RLS

```sql
✅ "Developers are viewable by everyone"
   - SELECT: true

✅ "Developers can update own profile"
   - UPDATE: auth.uid() = user_id

✅ "Users can create developer profile"
   - INSERT: auth.uid() = user_id

✅ "Developers can delete own profile"
   - DELETE: auth.uid() = user_id
```

### PROJECTS RLS

```sql
✅ "Projects are viewable by everyone"
   - SELECT: true (todos ven los proyectos)

✅ "Company owners can update own projects"
   - UPDATE: Dueño de la empresa puede editar

✅ "Company owners can create projects"
   - INSERT: Solo dueño de empresa puede crear

✅ "Company owners can delete own projects"
   - DELETE: Solo dueño puede eliminar
```

### APPLICATIONS RLS

```sql
✅ "Applications are viewable by everyone"
   - SELECT: true

✅ "Developers can create applications"
   - INSERT: El desarrollador crea su aplicación

✅ "Developers can update own applications"
   - UPDATE: Solo el desarrollador puede actualizar

✅ "Developers can delete own applications"
   - DELETE: Solo el desarrollador puede eliminar
```

### TRANSACTIONS RLS

```sql
✅ "Users can view own transactions"
   - SELECT: Solo el desarrollador o dueño de empresa

✅ "Service role can create transactions"
   - INSERT: auth.role() = 'service_role'

✅ "Service role can update transactions"
   - UPDATE: auth.role() = 'service_role'
```

## 📊 Migration 2: Índices Avanzados y Funciones

### Índices Creados

#### Índices Compuestos
```sql
✅ idx_projects_company_status
   ON projects(company_id, status)

✅ idx_applications_project_status
   ON applications(project_id, status)

✅ idx_developers_rating_created
   ON developers(rating DESC, created_at DESC)

✅ idx_transactions_project_status
   ON transactions(project_id, status)
```

#### Búsqueda de Texto Completo (Full Text Search)
```sql
✅ idx_projects_search (tsvector)
   - Busca en title y description

✅ idx_developers_search (tsvector)
   - Busca en bio y skills
```

#### Índices Parciales (Filtered)
```sql
✅ idx_projects_open
   - Solo proyectos con status = 'open'

✅ idx_applications_pending
   - Solo aplicaciones con status = 'pending'

✅ idx_transactions_pending
   - Solo transacciones con status = 'pending'
```

### Vistas SQL Creadas

#### v_projects_with_owner
```sql
SELECT p.*, c.name, prof.full_name, prof.email
FROM projects p
LEFT JOIN companies c
LEFT JOIN profiles prof
-- Retorna proyectos con info del dueño
```

#### v_applications_with_developer
```sql
SELECT a.*, d.rating, prof.full_name, prof.email
FROM applications a
LEFT JOIN developers d
LEFT JOIN profiles prof
-- Retorna aplicaciones con info del desarrollador
```

#### v_projects_stats
```sql
SELECT p.id, COUNT(DISTINCT a.id) as total_applications...
-- Estadísticas de proyectos
```

#### v_developers_stats
```sql
SELECT d.id, COUNT(DISTINCT a.id) as total_applications...
-- Estadísticas de desarrolladores y ganancias
```

### Funciones SQL Creadas

#### get_user_with_role(user_id UUID)
```sql
RETURNS TABLE (id, email, full_name, role, avatar_url)
-- Obtiene perfil completo del usuario con su rol
```

#### get_active_projects(company_id UUID)
```sql
RETURNS TABLE (id, title, description, budget, status, deadline)
-- Obtiene proyectos activos de una empresa (open, in_progress)
```

#### get_developer_earnings(developer_id UUID)
```sql
RETURNS DECIMAL
-- Calcula el total de ganancias de un desarrollador
```

## 🚀 Cómo Aplicar las Migrations

### Opción 1: Supabase Dashboard (Manual)

1. Ir a: https://supabase.com/dashboard
2. Seleccionar tu proyecto
3. Ir a SQL Editor
4. Copiar y ejecutar `20251016_create_ziely_schema.sql`
5. Luego ejecutar `20251016_advanced_indexes_and_functions.sql`

### Opción 2: CLI Supabase (Automático)

```bash
# Conectar a Supabase
supabase link --project-ref oycdquedmkwzdjeyowlv

# Ejecutar migrations
supabase db push

# Ver migrations ejecutadas
supabase db pull
```

### Opción 3: SQL directamente en Supabase

```bash
# Login a Supabase
supabase login

# Ejecutar SQL en el proyecto
supabase sql < supabase/migrations/20251016_create_ziely_schema.sql
supabase sql < supabase/migrations/20251016_advanced_indexes_and_functions.sql
```

## ✅ Verificación

### Verificar Tablas Creadas

```sql
SELECT table_name FROM information_schema.tables
WHERE table_schema = 'public';

-- Deberías ver: profiles, companies, developers, projects, applications, transactions
```

### Verificar RLS Habilitado

```sql
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public';

-- Deberías ver rowsecurity = true para todas
```

### Verificar Índices

```sql
SELECT indexname FROM pg_indexes WHERE schemaname = 'public';

-- Deberías ver todos los idx_* creados
```

### Verificar Vistas

```sql
SELECT table_name FROM information_schema.views
WHERE table_schema = 'public';

-- Deberías ver: v_projects_with_owner, v_applications_with_developer, etc.
```

## 📈 Triggers Automáticos

Todas las tablas tienen un trigger que **actualiza automáticamente** `updated_at`:

```sql
CREATE TRIGGER {table}_updated_at_trigger
BEFORE UPDATE ON public.{table}
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();
```

Esto significa que nunca necesitas actualizar `updated_at` manualmente.

## 🔑 Claves Extranjeras y Cascadas

- **profiles** → eliminando el usuario elimina todo asociado
- **companies** → eliminando compañía elimina sus proyectos y aplicaciones
- **projects** → eliminando proyecto elimina sus aplicaciones y transacciones
- **developers** → eliminando desarrollador elimina sus aplicaciones
- **applications** → relaciona proyectos con desarrolladores

## 📊 Diagrama de Relaciones

```
auth.users (Supabase Auth)
    ↓
profiles (id = auth.uid())
    ├── companies (owner_id → profiles.id)
    │   └── projects (company_id → companies.id)
    │       ├── applications (project_id → projects.id)
    │       └── transactions (project_id → projects.id)
    └── developers (user_id → profiles.id)
        ├── applications (developer_id → developers.id)
        └── transactions (developer_id → developers.id)
```

## 🎯 Próximo Paso (Paso 7)

El próximo paso será crear **Authentication Hooks y User Management**:
- Hooks para verificar autenticación
- Funciones para crear usuarios
- Manejo de roles y permisos
- Protección de rutas

## ✅ Checklist Paso 6

- [x] Crear todas las 6 tablas
- [x] Configurar foreign keys con cascadas
- [x] Habilitar RLS en todas las tablas
- [x] Crear políticas de seguridad
- [x] Crear triggers para updated_at
- [x] Crear índices compuestos
- [x] Crear índices de búsqueda de texto
- [x] Crear vistas para queries comunes
- [x] Crear funciones SQL útiles
- [x] Documentación completa

**¿Estamos listos para continuar con Paso 7?**
