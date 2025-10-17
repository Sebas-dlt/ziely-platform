'use client'

import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'

export default function DashboardPage() {
  const { user, loading } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!loading && user) {
      // Obtener el rol del usuario desde Supabase Auth
      const userRole = user.user_metadata?.role || user.app_metadata?.role || 'dev'
      
      // Redirigir según el rol del usuario
      if (userRole === 'admin') {
        navigate('/dashboard/admin', { replace: true })
      } else if (userRole === 'dev') {
        navigate('/dashboard/dev', { replace: true })
      } else if (userRole === 'cliente' || userRole === 'client') {
        navigate('/dashboard/cliente', { replace: true })
      } else {
        // Por defecto, ir a dev
        navigate('/dashboard/dev', { replace: true })
      }
    }
  }, [user, loading, navigate])

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500 mx-auto mb-4"></div>
        <p className="text-gray-600 font-medium">Cargando tu dashboard...</p>
      </div>
    </div>
  )
}
