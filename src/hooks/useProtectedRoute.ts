/**
 * Protected Route Hook
 * 
 * Hook para proteger rutas y verificar autenticación
 * Se usa en componentes que requieren autenticación
 */

import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from './useAuth'
import { useAuthorization } from './useAuthorization'

type Role = 'admin' | 'client' | 'developer'

interface UseProtectedRouteOptions {
  requiredRoles?: Role[]
  redirectTo?: string
}

interface UseProtectedRouteReturn {
  isLoading: boolean
  isAuthorized: boolean
}

/**
 * Hook para proteger rutas
 * 
 * @example
 * export function ProtectedPage() {
 *   const { isLoading, isAuthorized } = useProtectedRoute({
 *     requiredRoles: ['admin', 'client']
 *   })
 * 
 *   if (isLoading) return <Loading />
 *   if (!isAuthorized) return <Unauthorized />
 *   return <Dashboard />
 * }
 */
export function useProtectedRoute(
  options: UseProtectedRouteOptions = {}
): UseProtectedRouteReturn {
  const { requiredRoles, redirectTo = '/login' } = options
  const navigate = useNavigate()
  const { user, loading: authLoading } = useAuth()
  const { hasRole, isLoading: roleLoading } = useAuthorization()

  const isLoading = authLoading || roleLoading
  const isAuthorized = user !== null && (!requiredRoles || hasRole(requiredRoles))

  // Redirigir si no está autenticado
  useEffect(() => {
    if (!isLoading && !user) {
      navigate(redirectTo)
    }
  }, [isLoading, user, navigate, redirectTo])

  // Redirigir si no tiene los roles requeridos
  useEffect(() => {
    if (!isLoading && user && requiredRoles && !hasRole(requiredRoles)) {
      navigate('/unauthorized')
    }
  }, [isLoading, user, requiredRoles, hasRole, navigate])

  return {
    isLoading,
    isAuthorized,
  }
}

/**
 * Hook para verificar si el usuario está logueado
 */
export function useIsAuthenticated(): boolean {
  const { user, loading } = useAuth()
  return !loading && user !== null
}

/**
 * Hook para verificar si el usuario es admin
 */
export function useIsAdmin(): boolean {
  const { isAdmin } = useAuthorization()
  return isAdmin()
}

/**
 * Hook para verificar si el usuario es cliente
 */
export function useIsClient(): boolean {
  const { isClient } = useAuthorization()
  return isClient()
}

/**
 * Hook para verificar si el usuario es desarrollador
 */
export function useIsDeveloper(): boolean {
  const { isDeveloper } = useAuthorization()
  return isDeveloper()
}
