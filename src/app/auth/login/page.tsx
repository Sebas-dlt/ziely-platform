'use client'

import { LoginForm } from '@/components/Auth/LoginForm'
import { useAuth } from '@/hooks/useAuth'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function LoginPage() {
  const navigate = useNavigate()
  const { user, loading } = useAuth()

  // Si ya está autenticado, redirige al dashboard
  useEffect(() => {
    if (user && !loading) {
      navigate('/dashboard', { replace: true })
    }
  }, [user, loading, navigate])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-900 flex items-center justify-center px-4 py-12">
      <div className="w-full">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl animation-delay-2000"></div>
          <div className="absolute bottom-10 left-1/2 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl animation-delay-4000"></div>
        </div>

        {/* Container */}
        <div className="relative z-10 flex flex-col items-center">
          {/* Logo Section */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-white mb-2">Ziely</h1>
            <p className="text-xl text-blue-100">Conecta Desarrolladores con Oportunidades</p>
          </div>

          {/* Login Form */}
          <LoginForm />

          {/* Footer */}
          <p className="text-center text-blue-100 text-sm mt-8">
            © 2025 Ziely Platform. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </div>
  )
}
