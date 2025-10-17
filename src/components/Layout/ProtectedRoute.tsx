'use client'

import { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { useAuthorization } from '@/hooks/useAuthorization'

export interface ProtectedRouteProps {
  children: ReactNode
  requiredRole?: 'developer' | 'company' | 'investor' | 'admin'
  requiredPermissions?: string[]
  fallback?: ReactNode
}

/**
 * ProtectedRoute - Componente HOC que protege rutas
 *
 * Uso:
 * <ProtectedRoute requiredRole="developer">
 *   <DeveloperDashboard />
 * </ProtectedRoute>
 */
export function ProtectedRoute({
  children,
  requiredRole,
  requiredPermissions = [],
  fallback
}: ProtectedRouteProps) {
  const { user, loading: authLoading } = useAuth()
  const { hasRole, hasPermissions } = useAuthorization()

  // Mientras carga la autenticación
  if (authLoading) {
    return (
      fallback || (
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
      )
    )
  }

  // No está autenticado
  if (!user) {
    return <Navigate to="/auth/login" replace />
  }

  // Verificar rol requerido
  if (requiredRole && !hasRole(requiredRole)) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="bg-red-50 border border-red-200 rounded-lg p-8 max-w-md">
          <h1 className="text-2xl font-bold text-red-900 mb-2">Acceso Denegado</h1>
          <p className="text-red-700 mb-4">
            No tienes permisos para acceder a esta página. Se requiere rol: {requiredRole}
          </p>
          <a
            href="/dashboard"
            className="inline-block px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          >
            Volver al Dashboard
          </a>
        </div>
      </div>
    )
  }

  // Verificar permisos requeridos
  if (requiredPermissions.length > 0 && !hasPermissions(requiredPermissions)) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="bg-red-50 border border-red-200 rounded-lg p-8 max-w-md">
          <h1 className="text-2xl font-bold text-red-900 mb-2">Acceso Denegado</h1>
          <p className="text-red-700 mb-4">
            No tienes los permisos necesarios para acceder a esta página.
          </p>
          <a
            href="/dashboard"
            className="inline-block px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          >
            Volver al Dashboard
          </a>
        </div>
      </div>
    )
  }

  // Todo está bien, renderizar children
  return <>{children}</>
}

export default ProtectedRoute
