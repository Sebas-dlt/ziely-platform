# PASO 9: OAuth Integration ✅

**Fecha**: 16 de Octubre, 2025  
**Estado**: ✅ COMPLETADO

## 📁 Estructura Creada

```
src/
├── hooks/
│   ├── useGoogleAuth.ts          ✅ Google OAuth hook
│   └── useGithubAuth.ts          ✅ GitHub OAuth hook
├── components/Auth/
│   └── SocialLoginButtons.tsx    ✅ Social login buttons component
├── app/auth/
│   ├── google/callback/
│   │   └── page.tsx              ✅ Google callback page
│   └── github/callback/
│       └── page.tsx              ✅ GitHub callback page
└── lib/supabase/
    └── oauth-config.ts           ✅ OAuth configuration
```

## 🎯 Features Implementadas

### 1. **useGoogleAuth Hook**

Hook personalizado para manejar autenticación con Google.

**Funciones**:
- `signInWithGoogle(options?)` - Inicia sesión con Google
- `handleGoogleCallback()` - Procesa el callback de Google
- `signOut()` - Cierra la sesión

**Estado**:
- `loading` - Indica si está procesando
- `error` - Mensaje de error si falla
- `user` - Información del usuario autenticado

**Uso**:
```typescript
import { useGoogleAuth } from '@/hooks/useGoogleAuth'

export function LoginPage() {
  const { signInWithGoogle, loading, error } = useGoogleAuth()
  
  return (
    <>
      <button onClick={() => signInWithGoogle()}>
        {loading ? 'Conectando...' : 'Google'}
      </button>
      {error && <p>{error}</p>}
    </>
  )
}
```

### 2. **useGithubAuth Hook**

Hook personalizado para manejar autenticación con GitHub.

**Funciones**:
- `signInWithGithub(options?)` - Inicia sesión con GitHub
- `handleGithubCallback()` - Procesa el callback de GitHub
- `signOut()` - Cierra la sesión

**Estado**:
- `loading` - Indica si está procesando
- `error` - Mensaje de error si falla
- `user` - Información del usuario autenticado

**Uso**:
```typescript
import { useGithubAuth } from '@/hooks/useGithubAuth'

export function LoginPage() {
  const { signInWithGithub, loading, error } = useGithubAuth()
  
  return (
    <>
      <button onClick={() => signInWithGithub()}>
        {loading ? 'Conectando...' : 'GitHub'}
      </button>
      {error && <p>{error}</p>}
    </>
  )
}
```

### 3. **SocialLoginButtons Component**

Componente React que proporciona botones para login social.

**Props**:
```typescript
interface SocialLoginButtonsProps {
  redirectTo?: string          // URL de redirección personalizada
  showEmail?: boolean          // Mostrar opción de email
  onSuccess?: (provider: string) => void  // Callback al éxito
}
```

**Uso**:
```typescript
import { SocialLoginButtons } from '@/components/Auth/SocialLoginButtons'

export function LoginPage() {
  return (
    <SocialLoginButtons
      redirectTo="/dashboard"
      showEmail={true}
      onSuccess={(provider) => {
        console.log(`Logged in with ${provider}`)
      }}
    />
  )
}
```

**Features**:
- ✅ Botón de Google
- ✅ Botón de GitHub
- ✅ Manejo de errores
- ✅ Estados de carga
- ✅ Responsive design

### 4. **Callback Pages**

#### Google Callback (`/auth/google/callback`)
- Procesa el callback de Google OAuth
- Obtiene sesión automáticamente
- Redirige a `/dashboard` al éxito
- Muestra spinner de carga
- Maneja errores

#### GitHub Callback (`/auth/github/callback`)
- Procesa el callback de GitHub OAuth
- Obtiene sesión automáticamente
- Redirige a `/dashboard` al éxito
- Muestra spinner de carga
- Maneja errores

### 5. **OAuth Configuration**

Archivo centralizado con configuración de OAuth.

**Configuraciones**:
```typescript
export const OAUTH_PROVIDERS = {
  GOOGLE: { id: 'google', name: 'Google', ... },
  GITHUB: { id: 'github', name: 'GitHub', ... }
}
```

**Funciones de utilidad**:
```typescript
// Get redirect URL for provider
getOAuthRedirectUrl('google')

// Get provider config
getOAuthConfig('google')

// Get all providers
getAllOAuthProviders()

// Parse error from callback URL
parseOAuthError(searchParams)

// Get redirect route based on user role
getOAuthRedirectRoute(user)
```

---

## 🔐 Configuración Requerida

### 1. Google OAuth Setup

**En Google Cloud Console**:
1. Ve a https://console.cloud.google.com
2. Crea un nuevo proyecto
3. Habilita "Google+ API"
4. Crea OAuth 2.0 Client ID (Web application)
5. Agrega URLs autorizadas:
   ```
   http://localhost:5173
   http://localhost:5173/auth/google/callback
   https://tu-app.com
   https://tu-app.com/auth/google/callback
   ```
6. Copia Client ID y Client Secret

**En Supabase Dashboard**:
1. Ve a Authentication → Providers
2. Habilita Google
3. Pega Client ID y Client Secret
4. Guarda cambios

### 2. GitHub OAuth Setup

**En GitHub Settings**:
1. Ve a https://github.com/settings/apps (New OAuth App)
2. Rellena:
   - Application name: "Ziely"
   - Homepage URL: `http://localhost:5173` (dev) o tu dominio (prod)
   - Authorization callback URL: `http://localhost:5173/auth/github/callback`
3. Copia Client ID
4. Genera nuevo Client Secret

**En Supabase Dashboard**:
1. Ve a Authentication → Providers
2. Habilita GitHub
3. Pega Client ID y Client Secret
4. Guarda cambios

---

## 🚀 Uso en Componentes

### Ejemplo 1: Login Page Simple

```typescript
import { SocialLoginButtons } from '@/components/Auth/SocialLoginButtons'

export function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold mb-8">Bienvenido a Ziely</h1>
        <SocialLoginButtons redirectTo="/dashboard" />
      </div>
    </div>
  )
}
```

### Ejemplo 2: Custom OAuth Handler

```typescript
import { useGoogleAuth } from '@/hooks/useGoogleAuth'

export function CustomLoginButton() {
  const { signInWithGoogle, loading, error } = useGoogleAuth()

  return (
    <>
      <button
        onClick={() => signInWithGoogle({ redirectTo: '/developer/profile' })}
        disabled={loading}
      >
        {loading ? 'Conectando...' : 'Continuar con Google'}
      </button>
      {error && <div className="text-red-600">{error}</div>}
    </>
  )
}
```

### Ejemplo 3: Combo Google + GitHub

```typescript
import { useGoogleAuth } from '@/hooks/useGoogleAuth'
import { useGithubAuth } from '@/hooks/useGithubAuth'

export function LoginOptions() {
  const { signInWithGoogle, loading: googleLoading } = useGoogleAuth()
  const { signInWithGithub, loading: githubLoading } = useGithubAuth()

  return (
    <div className="space-y-2">
      <button onClick={() => signInWithGoogle()} disabled={googleLoading}>
        Google
      </button>
      <button onClick={() => signInWithGithub()} disabled={githubLoading}>
        GitHub
      </button>
    </div>
  )
}
```

---

## 🔄 OAuth Flow Detallado

### 1. Usuario Inicia Google Login
```
Usuario → Click "Continuar con Google" → signInWithGoogle()
```

### 2. Supabase Redirige a Google
```
App → Supabase OAuth endpoint → Google consent screen
```

### 3. Google Redirige de Vuelta
```
Google → /auth/google/callback?code=...&state=...
```

### 4. Supabase Procesa Callback
```
Callback page → handleGoogleCallback() → obtiene session → JWT token
```

### 5. Usuario Autenticado
```
Session establecida → Usuario logueado → Redirige a /dashboard
```

---

## 🧪 Testing

### Probar Google Login Localmente

```bash
# 1. Inicia el servidor
npm run dev

# 2. Ve a http://localhost:5173/auth/login

# 3. Haz clic en "Continuar con Google"

# 4. Completa el flujo de Google

# 5. Deberías ser redirigido a /dashboard
```

### Probar GitHub Login Localmente

```bash
# 1. Inicia el servidor
npm run dev

# 2. Ve a http://localhost:5173/auth/login

# 3. Haz clic en "Continuar con GitHub"

# 4. Completa el flujo de GitHub

# 5. Deberías ser redirigido a /dashboard
```

---

## 📋 Checklist de Configuración

- [ ] Crear Google OAuth App en Google Cloud Console
- [ ] Configurar Google en Supabase Dashboard
- [ ] Crear GitHub OAuth App en GitHub Settings
- [ ] Configurar GitHub en Supabase Dashboard
- [ ] Probar Google login localmente
- [ ] Probar GitHub login localmente
- [ ] Probar en produción
- [ ] Agregar URLs autorizadas a providers

---

## 🐛 Troubleshooting

### "invalid_client" error
**Causa**: Client ID o Client Secret inválidos
**Solución**: Verifica credenciales en Supabase Dashboard

### "invalid_scope" error
**Causa**: Scopes no permitidos por el proveedor
**Solución**: Verifica scopes en oauth-config.ts

### Callback URL mismatch
**Causa**: URL de callback no coincide entre app y proveedor
**Solución**: Asegúrate que coinciden exactamente

### Session perdida después de callback
**Causa**: Supabase no obtuvo token
**Solución**: Revisa logs en Supabase Dashboard

---

## 📚 Documentación Oficial

- [Supabase OAuth](https://supabase.com/docs/guides/auth/oauth2)
- [Google OAuth](https://developers.google.com/identity/protocols/oauth2)
- [GitHub OAuth](https://docs.github.com/en/developers/apps/building-oauth-apps)

---

## ✅ Archivos Creados

| Archivo | Líneas | Propósito |
|---------|--------|-----------|
| `useGoogleAuth.ts` | 86 | Google OAuth hook |
| `useGithubAuth.ts` | 86 | GitHub OAuth hook |
| `SocialLoginButtons.tsx` | 108 | Social buttons component |
| `google/callback/page.tsx` | 55 | Google callback page |
| `github/callback/page.tsx` | 55 | GitHub callback page |
| `oauth-config.ts` | 120 | OAuth configuration |
| **TOTAL** | **510** | **6 archivos** |

---

## 🎯 Próximo Paso: PASO 10

**Objetivo**: Integración de Pagos con Stripe

**Lo que implementaremos**:
- [ ] Stripe Account Setup
- [ ] Payment Integration
- [ ] Webhook Handling
- [ ] Transaction Management

---

**¿Continuamos con PASO 10: Pagos (Stripe)? 🚀**
