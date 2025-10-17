'use client'

import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { SocialLoginButtons } from '@/components/Auth/SocialLoginButtons'
import { Users, Target, Zap } from 'lucide-react'
import Layout from '@/components/Layout/Layout'

export default function SignupPage() {
  const navigate = useNavigate()
  const { user, loading: authLoading, signUp } = useAuth()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'dev' as 'dev' | 'cliente' | 'admin'
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [showPassword, setShowPassword] = useState(false)
  const [agreeTerms, setAgreeTerms] = useState(false)
  const [loading, setLoading] = useState(false)
  const [authError, setAuthError] = useState<string | null>(null)

  // Si ya está autenticado, redirige al dashboard
  useEffect(() => {
    if (user && !authLoading) {
      navigate('/dashboard', { replace: true })
    }
  }, [user, authLoading, navigate])

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Nombre completo requerido'
    } else if (formData.fullName.length < 3) {
      newErrors.fullName = 'Mínimo 3 caracteres'
    }

    if (!formData.email) {
      newErrors.email = 'Email requerido'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email inválido'
    }

    if (!formData.password) {
      newErrors.password = 'Contraseña requerida'
    } else if (formData.password.length < 8) {
      newErrors.password = 'Mínimo 8 caracteres'
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Debe contener mayúsculas, minúsculas y números'
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden'
    }

    if (!agreeTerms) {
      newErrors.terms = 'Debes aceptar los términos y condiciones'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setAuthError(null)

    if (!validateForm()) return

    setLoading(true)
    try {
      await signUp(formData.email, formData.password, {
        full_name: formData.fullName,
        role: formData.role
      })
      navigate('/dashboard')
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al crear la cuenta'
      setAuthError(errorMessage)
      console.error('Signup error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const userTypeOptions = [
    { value: 'dev', label: '👨‍💻 Desarrollador - Gana resolviendo proyectos' },
    { value: 'cliente', label: '🏢 Cliente - Publica proyectos y contrata devs' },
    { value: 'admin', label: '�️ Administrador - Gestiona la plataforma' }
  ]

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Column - Content */}
            <div className="hidden lg:block pt-8">
              <div className="mb-10">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                  Únete a la Revolución del Crowdsolving
                </h1>
                <p className="text-xl text-gray-600">
                  Conecta con oportunidades, resuelve problemas y crece profesionalmente.
                </p>
              </div>

              {/* Benefits by User Type */}
              <div className="space-y-6">
                <div className="p-6 bg-white rounded-xl border border-gray-200 hover:border-emerald-500 transition">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users className="h-6 w-6 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Para Desarrolladores</h3>
                      <p className="text-gray-600 text-sm">Acceso a múltiples proyectos, gana dinero y construye tu reputación</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white rounded-xl border border-gray-200 hover:border-emerald-500 transition">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Target className="h-6 w-6 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Para Empresas</h3>
                      <p className="text-gray-600 text-sm">Recibe PoCs visuales de múltiples desarrolladores compitiendo</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white rounded-xl border border-gray-200 hover:border-emerald-500 transition">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Zap className="h-6 w-6 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Para Inversores</h3>
                      <p className="text-gray-600 text-sm">Invierte en talento y crece tu portafolio junto con desarrolladores</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <div>
              <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
                {/* Header */}
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Crear Cuenta</h2>
                  <p className="text-gray-600">Únete a miles de profesionales en Ziely</p>
                </div>

                {/* Error Message */}
                {authError && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-800 text-sm font-medium">{authError}</p>
                  </div>
                )}

                {/* Signup Form */}
                <form onSubmit={handleSubmit} className="space-y-5 mb-6">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-semibold text-gray-700 mb-2">
                      Nombre Completo
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Juan Pérez"
                      className={`w-full px-4 py-3 border rounded-lg font-medium text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition ${
                        errors.fullName ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {errors.fullName && <p className="text-red-600 text-sm mt-1">{errors.fullName}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                      Correo Electrónico
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="tu@email.com"
                      className={`w-full px-4 py-3 border rounded-lg font-medium text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition ${
                        errors.email ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
                  </div>

                  {/* User Type */}
                  <div>
                    <label htmlFor="role" className="block text-sm font-semibold text-gray-700 mb-2">
                      ¿Qué tipo de usuario eres?
                    </label>
                    <select
                      id="role"
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                    >
                      {userTypeOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Password */}
                  <div>
                    <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                      Contraseña
                    </label>
                    <div className="relative">
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="••••••••"
                        className={`w-full px-4 py-3 border rounded-lg font-medium text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition ${
                          errors.password ? 'border-red-500' : 'border-gray-300'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-900 text-sm font-medium"
                      >
                        {showPassword ? 'Ocultar' : 'Mostrar'}
                      </button>
                    </div>
                    {errors.password && <p className="text-red-600 text-sm mt-1">{errors.password}</p>}
                    <p className="text-gray-500 text-xs mt-2">Mínimo 8 caracteres, mayúsculas, minúsculas y números</p>
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-700 mb-2">
                      Confirmar Contraseña
                    </label>
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="••••••••"
                      className={`w-full px-4 py-3 border rounded-lg font-medium text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition ${
                        errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {errors.confirmPassword && (
                      <p className="text-red-600 text-sm mt-1">{errors.confirmPassword}</p>
                    )}
                  </div>

                  {/* Terms & Conditions */}
                  <div className="flex items-start">
                    <input
                      id="terms"
                      type="checkbox"
                      checked={agreeTerms}
                      onChange={(e) => {
                        setAgreeTerms(e.target.checked)
                        if (errors.terms) {
                          setErrors(prev => ({ ...prev, terms: '' }))
                        }
                      }}
                      className="w-4 h-4 mt-1 rounded border-gray-300 text-emerald-600"
                    />
                    <label htmlFor="terms" className="ml-3 text-sm text-gray-700">
                      Acepto los{' '}
                      <Link to="/legal/terms" className="text-emerald-600 hover:underline font-semibold">
                        términos y condiciones
                      </Link>{' '}
                      y la{' '}
                      <Link to="/legal/privacy" className="text-emerald-600 hover:underline font-semibold">
                        política de privacidad
                      </Link>
                    </label>
                  </div>
                  {errors.terms && <p className="text-red-600 text-sm">{errors.terms}</p>}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading || authLoading}
                    className="w-full px-4 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white rounded-lg font-semibold shadow-md shadow-emerald-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition mt-6"
                  >
                    {loading ? 'Creando cuenta...' : 'Crear Cuenta'}
                  </button>
                </form>

                {/* Divider */}
                <div className="relative mb-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500 font-medium">O</span>
                  </div>
                </div>

                {/* Social Login */}
                <SocialLoginButtons showEmail={false} />

                {/* Login Link */}
                <p className="text-center text-gray-700 font-medium mt-6">
                  ¿Ya tienes cuenta?{' '}
                  <Link to="/auth/login" className="text-emerald-600 hover:text-emerald-700 font-semibold">
                    Inicia sesión
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
