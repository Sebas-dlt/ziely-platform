/**
 * Hooks de Autenticación y Autorización
 * 
 * Exporta todos los hooks relacionados con autenticación
 */

export { useAuth } from './useAuth'
export { useUserProfile } from './useUserProfile'
export { useAuthorization } from './useAuthorization'
export {
  useProtectedRoute,
  useIsAuthenticated,
  useIsAdmin,
  useIsClient,
  useIsDeveloper,
} from './useProtectedRoute'

export type * from './useAuth'
