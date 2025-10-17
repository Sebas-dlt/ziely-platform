'use client'

import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { Link } from 'react-router-dom'

export function ForgotPasswordForm() {
  const { resetPassword, loading, error: authError } = useAuth()
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!email) {
      newErrors.email = 'Email requerido'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Email inválido'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    try {
      await resetPassword(email)
      setSubmitted(true)
      setEmail('')
    } catch (err) {
      console.error('Password reset error:', err)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value)
    if (errors.email) {
      setErrors(prev => ({ ...prev, email: '' }))
    }
  }

  if (submitted) {
    return (
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Email Enviado</h2>
            <p className="text-gray-600 mb-6">
              Hemos enviado un enlace para recuperar tu contraseña a <strong>{email}</strong>
            </p>
            <p className="text-gray-600 text-sm mb-6">
              Revisa tu bandeja de entrada (y spam) en los próximos 10 minutos.
            </p>

            <Link
              to="/auth/login"
              className="inline-block w-full px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Volver al Login
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-md">
      <div className="bg-white rounded-lg shadow-lg p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Recuperar Contraseña</h1>
          <p className="text-gray-600 mt-2">Ingresa tu email para recibir instrucciones</p>
        </div>

        {/* Error Message */}
        {authError && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-800 text-sm font-medium">{authError}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 mb-6">
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Correo Electrónico
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={handleChange}
              placeholder="tu@email.com"
              className={`w-full px-4 py-2 border rounded-lg font-medium text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition mt-6"
          >
            {loading ? 'Enviando...' : 'Enviar Instrucciones'}
          </button>
        </form>

        {/* Help Text */}
        <p className="text-center text-gray-600 text-sm mb-6">
          El enlace de recuperación expirará en 24 horas. Si no ves el email, revisa tu carpeta de spam.
        </p>

        {/* Back Links */}
        <div className="space-y-2 text-center text-sm">
          <Link to="/auth/login" className="block text-blue-600 hover:underline">
            Volver al Login
          </Link>
          <Link to="/auth/signup" className="block text-blue-600 hover:underline">
            Crear Nueva Cuenta
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ForgotPasswordForm
