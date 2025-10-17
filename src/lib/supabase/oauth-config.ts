/**
 * OAuth Configuration for Supabase
 * 
 * Configuración centralizada para proveedores OAuth (Google, GitHub)
 * Supabase maneja automáticamente la autenticación mediante JWT
 */

export const OAUTH_PROVIDERS = {
  GOOGLE: {
    id: 'google',
    name: 'Google',
    displayName: 'Continuar con Google',
    icon: 'google',
    redirectUrl: '/auth/google/callback',
    scopes: ['profile', 'email'] // Solicitados automáticamente por Supabase
  },
  GITHUB: {
    id: 'github',
    name: 'GitHub',
    displayName: 'Continuar con GitHub',
    icon: 'github',
    redirectUrl: '/auth/github/callback',
    scopes: ['read:user', 'user:email'] // Solicitados automáticamente por Supabase
  }
} as const

/**
 * Get OAuth redirect URL based on provider
 * @param provider - OAuth provider ID ('google' | 'github')
 * @returns Full redirect URL
 */
export function getOAuthRedirectUrl(provider: keyof typeof OAUTH_PROVIDERS): string {
  const config = OAUTH_PROVIDERS[provider]
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:5173'
  return `${baseUrl}${config.redirectUrl}`
}

/**
 * Get OAuth provider configuration
 * @param provider - OAuth provider ID
 * @returns Provider configuration object
 */
export function getOAuthConfig(provider: keyof typeof OAUTH_PROVIDERS) {
  return OAUTH_PROVIDERS[provider]
}

/**
 * Get all available OAuth providers
 * @returns Array of provider configurations
 */
export function getAllOAuthProviders() {
  return Object.values(OAUTH_PROVIDERS)
}

/**
 * Parse OAuth error from URL
 * Supabase adds error and error_description to the callback URL
 * @param searchParams - URL search parameters from callback
 * @returns Error message or null
 */
export function parseOAuthError(searchParams: URLSearchParams | Record<string, string>): string | null {
  const params = searchParams instanceof URLSearchParams ? Object.fromEntries(searchParams) : searchParams
  
  if (params.error) {
    return params.error_description || params.error
  }
  
  return null
}

/**
 * Session Management for OAuth
 * Supabase automatically sets up session after OAuth callback
 */
export interface OAuthSession {
  access_token: string
  refresh_token: string
  user: {
    id: string
    email: string
    user_metadata: {
      name?: string
      avatar_url?: string
      provider?: string
    }
  }
}

/**
 * OAuth Flow States
 */
export const OAUTH_FLOW_STATES = {
  IDLE: 'idle',
  LOADING: 'loading',
  SUCCESS: 'success',
  ERROR: 'error'
} as const

export type OAuthFlowState = typeof OAUTH_FLOW_STATES[keyof typeof OAUTH_FLOW_STATES]

/**
 * Default redirect routes after OAuth callback
 */
export const OAUTH_REDIRECT_ROUTES = {
  DEVELOPER: '/dashboard/developer',
  INVESTOR: '/dashboard/investor',
  ADMIN: '/dashboard/admin',
  DEFAULT: '/dashboard'
} as const

/**
 * Helper to determine redirect route based on user role/metadata
 * @param user - OAuth user object
 * @returns Redirect route
 */
export function getOAuthRedirectRoute(user?: OAuthSession['user']): string {
  if (!user?.user_metadata) {
    return OAUTH_REDIRECT_ROUTES.DEFAULT
  }

  const role = (user.user_metadata as any)?.role
  
  switch (role) {
    case 'developer':
      return OAUTH_REDIRECT_ROUTES.DEVELOPER
    case 'investor':
      return OAUTH_REDIRECT_ROUTES.INVESTOR
    case 'admin':
      return OAUTH_REDIRECT_ROUTES.ADMIN
    default:
      return OAUTH_REDIRECT_ROUTES.DEFAULT
  }
}
