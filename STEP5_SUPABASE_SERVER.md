# PASO 5: Server-side Supabase Client ✅

**Fecha**: 16 de Octubre, 2025  
**Estado**: ✅ COMPLETADO

## 📁 Estructura Creada

```
src/lib/supabase/
├── config.ts          ✅ Configuración centralizada
├── client.ts          ✅ Cliente Supabase para Browser
├── server.ts          ✅ Cliente Supabase para Servidor (NUEVO)
├── types.ts           ✅ Tipos de la base de datos (NUEVO)
├── client.test.ts     ✅ Tests del cliente browser
└── server.test.ts     ✅ Tests del cliente servidor (NUEVO)
```

## 📋 Archivos Creados

### 1. `server.ts` - Cliente Servidor
- `createServerClient()` - Crea instancia de Supabase con Service Role Key
- `getServerSupabaseClient()` - Patrón Singleton para reutilizar cliente
- **adminUsers** - Operaciones de autenticación y usuarios
  - `create(email, password, metadata)` - Crear usuarios
  - `update(userId, updates)` - Actualizar usuarios
  - `delete(userId)` - Eliminar usuarios
  - `getById(userId)` - Obtener usuario por ID
  - `list()` - Listar todos los usuarios
- **serverDB** - Operaciones de base de datos
  - `table(tableName)` - Acceder a tablas con Service Role
  - `rpc(functionName, params)` - Llamar funciones RPC
- **serverStorage** - Operaciones de almacenamiento
  - `getPublicUrl(bucket, path)` - Obtener URL pública
  - `upload(bucket, path, file, options)` - Subir archivos
  - `download(bucket, path)` - Descargar archivos
  - `delete(bucket, path)` - Eliminar archivos
- **serverAuth** - Operaciones de autenticación admin
  - `getSession()` - Obtener sesión del admin
  - `signOut()` - Cerrar sesión

### 2. `types.ts` - Tipos de Base de Datos
- Define el tipo `Database` con todas las tablas
- Proporciona type-safety para queries
- Tablas incluidas:
  - `profiles` - Perfiles de usuarios
  - `companies` - Empresas/Clientes
  - `developers` - Perfiles de desarrolladores
  - `projects` - Proyectos

### 3. `server.test.ts` - Tests del Servidor
- Verifica que el cliente servidor se crea correctamente
- Valida el patrón Singleton
- Confirma que todas las funciones están disponibles

## ⚠️ Diferencias: Browser vs Server Client

| Característica | Browser Client | Server Client |
|---|---|---|
| API Key | ANON_KEY (pública) | SERVICE_ROLE_KEY (privada) |
| Sesión | Gestiona sesión de usuario | Sin sesión persistente |
| Permisos | RLS policies (Row Level Security) | Acceso total con Service Role |
| Uso | Componentes React | Server actions, backends |
| Seguridad | Expuesta al navegador | Privada en servidor |

## 🔐 Seguridad

**⚠️ CRÍTICO: Nunca expongas `SERVICE_ROLE_KEY` al cliente**

```typescript
// ❌ MAL - Nunca hagas esto
import { serverAuth } from '@/lib/supabase/server'
export function MyComponent() {
  const token = serverAuth.getSession() // ❌ No expongas esto al cliente
  return <div>{token}</div>
}

// ✅ BIEN - Usa solo en el servidor
export async function handleUserCreation(email: string) {
  const user = await adminUsers.create(email, 'temp-password')
  return user
}
```

## 🧪 Cómo Usar

### Crear Usuario (Server Action)

```typescript
'use server'

import { adminUsers } from '@/lib/supabase/server'

export async function createNewUser(email: string, password: string) {
  try {
    const user = await adminUsers.create(email, password, {
      role: 'developer',
      joinedAt: new Date().toISOString(),
    })
    console.log('✅ Usuario creado:', user.user?.id)
    return user
  } catch (error) {
    console.error('❌ Error creando usuario:', error)
    throw error
  }
}
```

### Actualizar Usuario

```typescript
'use server'

import { adminUsers } from '@/lib/supabase/server'

export async function updateUserRole(userId: string, role: string) {
  try {
    const user = await adminUsers.update(userId, { role })
    console.log('✅ Usuario actualizado')
    return user
  } catch (error) {
    console.error('❌ Error actualizando usuario:', error)
    throw error
  }
}
```

### Consultar Base de Datos (Server)

```typescript
'use server'

import { serverDB } from '@/lib/supabase/server'

export async function getAllProfiles() {
  try {
    const { data, error } = await serverDB
      .table('profiles')
      .select('*')
      .eq('role', 'developer')

    if (error) throw error
    return data
  } catch (error) {
    console.error('❌ Error:', error)
    throw error
  }
}
```

### Subir Archivo (Server)

```typescript
'use server'

import { serverStorage } from '@/lib/supabase/server'

export async function uploadUserAvatar(userId: string, file: File) {
  try {
    const path = `avatars/${userId}/${Date.now()}`
    await serverStorage.upload('avatars', path, file)
    
    const publicUrl = serverStorage.getPublicUrl('avatars', path)
    console.log('✅ Archivo subido:', publicUrl)
    return publicUrl
  } catch (error) {
    console.error('❌ Error subiendo archivo:', error)
    throw error
  }
}
```

## ✅ Verificación

```bash
# 1. Verificar que los archivos existen
ls src/lib/supabase/

# 2. Compilar sin errores
pnpm build

# 3. Ejecutar tests
pnpm test src/lib/supabase/server.test.ts

# 4. Iniciar dev server
pnpm dev
```

## 🎯 Próximo Paso (Paso 6)

El próximo paso será crear **Base de Datos Migrations y RLS Policies**:
- Crear tablas en PostgreSQL
- Configurar Row Level Security (RLS)
- Establecer políticas de acceso

## 📝 Resumen

✅ **Paso 5 Completado**
- Server client con Service Role Key
- Operaciones CRUD de usuarios
- Acceso a base de datos con permisos elevados
- Manejo de archivos en Storage
- Type-safety con TypeScript
- Tests de verificación

**¿Estamos listos para continuar con Paso 6?**
