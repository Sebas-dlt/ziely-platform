/**
 * Authorization Hook
 * 
 * Hook para verificar permisos y roles del usuario
 * Proporciona: hasRole, isAdmin, isClient, isDeveloper, can
 */

import { useUserProfile } from './useUserProfile'
import { useAuth } from './useAuth'

type Permission = 'create_project' | 'apply_to_project' | 'manage_users' | 'view_analytics'
type Role = 'admin' | 'client' | 'developer'

interface UseAuthorizationReturn {
  hasRole: (role: Role | Role[]) => boolean
  isAdmin: () => boolean
  isClient: () => boolean
  isDeveloper: () => boolean
  can: (permission: Permission) => boolean
  userRole: Role | null
  isLoading: boolean
}

// Mapa de permisos por rol
const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  admin: [
    'create_project',
    'apply_to_project',
    'manage_users',
    'view_analytics',
  ],
  client: [
    'create_project',
    'view_analytics',
  ],
  developer: [
    'apply_to_project',
  ],
}

export function useAuthorization(): UseAuthorizationReturn {
  const { user } = useAuth()
  const { profile, loading: profileLoading } = useUserProfile()

  const userRole = (profile?.role as Role) || null

  const hasRole = (roles: Role | Role[]): boolean => {
    if (!userRole) return false
    if (Array.isArray(roles)) {
      return roles.includes(userRole)
    }
    return userRole === roles
  }

  const isAdmin = (): boolean => {
    return hasRole('admin')
  }

  const isClient = (): boolean => {
    return hasRole('client')
  }

  const isDeveloper = (): boolean => {
    return hasRole('developer')
  }

  const can = (permission: Permission): boolean => {
    if (!userRole) return false
    const permissions = ROLE_PERMISSIONS[userRole]
    return permissions.includes(permission)
  }

  return {
    hasRole,
    isAdmin,
    isClient,
    isDeveloper,
    can,
    userRole,
    isLoading: profileLoading || !user,
  }
}
