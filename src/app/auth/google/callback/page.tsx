'use client'

import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useSupabase } from '@/lib/supabase/client'

export default function GoogleCallbackPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const supabase = useSupabase()
  const [message, setMessage] = useState('Procesando autenticación de Google...')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const processCallback = async () => {
      try {
        // Espera un poco para que Supabase procese el hash automáticamente
        await new Promise(resolve => setTimeout(resolve, 500))

        // Obtén la sesión actual (Supabase debería haber procesado el token del hash)
        const { data: { session }, error } = await supabase.auth.getSession()

        if (error) {
          console.error('Session error:', error)
          throw error
        }

        if (session?.user) {
          console.log('User authenticated:', session.user.email)
          setMessage('¡Autenticación exitosa! Redirigiendo...')
          setLoading(false)
          
          setTimeout(() => {
            navigate('/dashboard', { replace: true })
          }, 1000)
        } else {
          console.log('No session found, hash location:', location.hash)
          
          // Si aún no hay sesión, espera un poco más
          await new Promise(resolve => setTimeout(resolve, 1000))
          const { data: { session: session2 } } = await supabase.auth.getSession()
          
          if (session2?.user) {
            setMessage('¡Autenticación exitosa! Redirigiendo...')
            setLoading(false)
            
            setTimeout(() => {
              navigate('/dashboard', { replace: true })
            }, 1000)
          } else {
            throw new Error('No se pudo obtener la sesión después del callback')
          }
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Error desconocido'
        console.error('Google callback error:', errorMessage)
        setMessage(`Error: ${errorMessage}`)
        setLoading(false)
        
        setTimeout(() => {
          navigate('/auth/login', { replace: true })
        }, 3000)
      }
    }

    processCallback()
  }, [supabase, navigate, location.hash])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-emerald-50">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <div className="text-center">
          {loading && (
            <>
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500 mx-auto mb-4"></div>
              <h1 className="text-xl font-semibold text-gray-800 mb-2">Conectando con Google</h1>
            </>
          )}
          
          <p className="text-gray-600 font-medium">{message}</p>
        </div>
      </div>
    </div>
  )
}
