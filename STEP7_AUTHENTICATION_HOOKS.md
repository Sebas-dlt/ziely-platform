# PASO 7: Authentication Hooks y User Management ✅

**Fecha**: 16 de Octubre, 2025  
**Estado**: ✅ COMPLETADO

## 📁 Estructura Creada

```
src/hooks/
├── useAuth.ts              ✅ Hook principal de autenticación
├── useUserProfile.ts       ✅ Hook para manejo del perfil
├── useAuthorization.ts     ✅ Hook para verificar roles y permisos
├── useProtectedRoute.ts    ✅ Hook para proteger rutas
├── index.ts                ✅ Archivo índice para fácil importación
└── __tests__/              (tests existentes)
```

## 📋 Hooks Creados

### 1. **useAuth** - Hook Principal de Autenticación

```typescript
interface UseAuthReturn {
  user: User | null              // Usuario actual de Supabase Auth
  session: Session | null        // Sesión actual
  loading: boolean               // Estado de carga
  error: Error | null            // Error si existe
  signIn: (email, password) => Promise<void>
  signUp: (email, password, metadata?) => Promise<void>
  signOut: () => Promise<void>
  signInWithOAuth: (provider) => Promise<void>  // Google, GitHub
  resetPassword: (email) => Promise<void>
}
```

**Características:**
- ✅ Obtiene automáticamente la sesión al montar
- ✅ Escucha cambios de autenticación en tiempo real
- ✅ Manejo completo de errores
- ✅ Soporta OAuth (Google, GitHub)
- ✅ Recuperación de contraseña

**Uso:**
```typescript
import { useAuth } from '@/hooks'

export function MyComponent() {
  const { user, loading, signIn, signOut } = useAuth()

  if (loading) return <div>Cargando...</div>

  return (
    <div>
      {user ? (
        <>
          <p>Bienvenido, {user.email}</p>
          <button onClick={signOut}>Cerrar sesión</button>
        </>
      ) : (
        <button onClick={() => signIn('user@example.com', 'password')}>
          Iniciar sesión
        </button>
      )}
    </div>
  )
}
```

---

### 2. **useUserProfile** - Manejo del Perfil

```typescript
interface UserProfile {
  id: string
  email: string
  full_name: string | null
  avatar_url: string | null
  role: 'admin' | 'client' | 'developer'
  metadata: Record<string, unknown> | null
  created_at: string
  updated_at: string
}

interface UseUserProfileReturn {
  profile: UserProfile | null
  loading: boolean
  error: Error | null
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>
  uploadAvatar: (file: File) => Promise<string>
}
```

**Características:**
- ✅ Carga automáticamente el perfil del usuario
- ✅ Actualiza perfil en Supabase
- ✅ Carga y gestiona avatares
- ✅ Tipos completos con TypeScript

**Uso:**
```typescript
import { useUserProfile } from '@/hooks'

export function ProfilePage() {
  const { profile, updateProfile, uploadAvatar } = useUserProfile()

  const handleNameChange = async (fullName: string) => {
    await updateProfile({ full_name: fullName })
  }

  const handleAvatarUpload = async (file: File) => {
    const url = await uploadAvatar(file)
    console.log('Avatar URL:', url)
  }

  return (
    <div>
      <img src={profile?.avatar_url} alt="Avatar" />
      <input type="text" defaultValue={profile?.full_name} />
      <input type="file" onChange={(e) => handleAvatarUpload(e.target.files?.[0]!)} />
    </div>
  )
}
```

---

### 3. **useAuthorization** - Verificar Roles y Permisos

```typescript
type Permission = 
  | 'create_project'
  | 'apply_to_project'
  | 'manage_users'
  | 'view_analytics'

interface UseAuthorizationReturn {
  hasRole: (role: Role | Role[]) => boolean
  isAdmin: () => boolean
  isClient: () => boolean
  isDeveloper: () => boolean
  can: (permission: Permission) => boolean
  userRole: Role | null
  isLoading: boolean
}
```

**Mapa de Permisos por Rol:**

| Rol | Permisos |
|-----|----------|
| **admin** | Todos |
| **client** | create_project, view_analytics |
| **developer** | apply_to_project |

**Uso:**
```typescript
import { useAuthorization } from '@/hooks'

export function DashboardPage() {
  const { isAdmin, can, userRole } = useAuthorization()

  return (
    <div>
      <p>Tu rol: {userRole}</p>
      
      {isAdmin() && <button>Gestionar usuarios</button>}
      
      {can('create_project') && <button>Crear proyecto</button>}
      
      {can('apply_to_project') && <button>Aplicar a proyecto</button>}
    </div>
  )
}
```

---

### 4. **useProtectedRoute** - Proteger Rutas

```typescript
interface UseProtectedRouteReturn {
  isLoading: boolean
  isAuthorized: boolean
}
```

**Funciones Adicionales:**
- `useIsAuthenticated()` - ¿está logueado?
- `useIsAdmin()` - ¿es admin?
- `useIsClient()` - ¿es cliente?
- `useIsDeveloper()` - ¿es desarrollador?

**Uso:**
```typescript
import { useProtectedRoute } from '@/hooks'

export function AdminPage() {
  const { isLoading, isAuthorized } = useProtectedRoute({
    requiredRoles: ['admin'],
    redirectTo: '/login'
  })

  if (isLoading) return <div>Verificando acceso...</div>
  if (!isAuthorized) return <div>No autorizado</div>

  return <div>Panel de Administrador</div>
}
```

---

## 🔄 Flujo de Autenticación

```
1. Usuario abre la app
   ↓
2. useAuth() obtiene la sesión de Supabase
   ↓
3. Si hay sesión → carga el perfil con useUserProfile()
   ↓
4. useAuthorization() verifica el rol
   ↓
5. Las rutas protegidas verifican permisos
   ↓
6. Se muestra contenido según rol
```

## 📊 Estructura de Datos

```typescript
// En Supabase Auth
interface AuthUser {
  id: UUID
  email: string
  // ... otros campos de auth
}

// En base de datos (profiles)
interface UserProfile {
  id: UUID (= auth.user.id)
  email: string
  full_name: string
  avatar_url: string
  role: 'admin' | 'client' | 'developer'
  metadata: JSONB
}
```

## 🧪 Ejemplos de Uso Completos

### Ejemplo 1: Página de Login

```typescript
import { useAuth } from '@/hooks'
import { useState } from 'react'

export function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { signIn, error, loading } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await signIn(email, password)
      // Redirigir después del login
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Contraseña"
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Iniciando sesión...' : 'Iniciar sesión'}
      </button>
      {error && <p style={{ color: 'red' }}>{error.message}</p>}
    </form>
  )
}
```

### Ejemplo 2: Página de Perfil

```typescript
import { useUserProfile, useAuth } from '@/hooks'

export function ProfilePage() {
  const { user } = useAuth()
  const { profile, loading, updateProfile, uploadAvatar } = useUserProfile()

  const handleUpdateName = async (fullName: string) => {
    await updateProfile({ full_name: fullName })
  }

  if (loading) return <div>Cargando perfil...</div>
  if (!profile) return <div>No se pudo cargar el perfil</div>

  return (
    <div>
      <h1>Mi Perfil</h1>
      <p>Email: {profile.email}</p>
      <p>Nombre: {profile.full_name}</p>
      <p>Rol: {profile.role}</p>
      <img src={profile.avatar_url!} alt="Avatar" />
      
      <input
        type="text"
        defaultValue={profile.full_name || ''}
        onChange={(e) => handleUpdateName(e.target.value)}
      />
      
      <input
        type="file"
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) uploadAvatar(file)
        }}
        accept="image/*"
      />
    </div>
  )
}
```

### Ejemplo 3: Rutas Protegidas

```typescript
import { useProtectedRoute, useIsAdmin } from '@/hooks'
import { useNavigate } from 'react-router-dom'

export function AdminDashboard() {
  const navigate = useNavigate()
  const { isLoading, isAuthorized } = useProtectedRoute({
    requiredRoles: ['admin']
  })
  const isAdmin = useIsAdmin()

  if (isLoading) return <div>Verificando acceso...</div>
  if (!isAuthorized) {
    navigate('/unauthorized')
    return null
  }

  return (
    <div>
      <h1>Panel de Administrador</h1>
      {isAdmin && <button>Gestionar usuarios</button>}
    </div>
  )
}
```

## 🚀 Próximas Integraciones

Estos hooks se integran con:

1. **Router** - Proteger rutas con `useProtectedRoute`
2. **Components** - Mostrar/ocultar elementos según rol
3. **API calls** - Usar `useAuth` para obtener token
4. **Form validation** - Validar permisos antes de enviar
5. **Analytics** - Trackear por rol y permisos

## ✅ Checklist Paso 7

- [x] Crear useAuth hook
- [x] Crear useUserProfile hook
- [x] Crear useAuthorization hook
- [x] Crear useProtectedRoute hook
- [x] Agregar funciones de utilidad (useIsAdmin, etc)
- [x] Crear archivo índice (index.ts)
- [x] Validar tipos TypeScript
- [x] Documentación completa con ejemplos

**¿Estamos listos para continuar con Paso 8?**
