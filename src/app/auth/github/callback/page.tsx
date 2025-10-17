'use client'

import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGithubAuth } from '@/hooks/useGithubAuth'

export default function GithubCallbackPage() {
  const navigate = useNavigate()
  const { handleGithubCallback, error, loading } = useGithubAuth()
  const [message, setMessage] = useState('Procesando autenticacion de GitHub...')

  useEffect(() => {
    const processCallback = async () => {
      try {
        const user = await handleGithubCallback()
        
        if (user) {
          setMessage('Autenticacion exitosa. Redirigiendo...')
          setTimeout(() => {
            navigate('/dashboard')
          }, 1500)
        } else if (error) {
          setMessage(`Error: ${error}`)
          setTimeout(() => {
            navigate('/auth/login')
          }, 3000)
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Error desconocido'
        setMessage(`Error: ${errorMessage}`)
        setTimeout(() => {
          navigate('/auth/login')
        }, 3000)
      }
    }

    processCallback()
  }, [handleGithubCallback, error, navigate])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <div className="text-center">
          {loading && (
            <>
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-800 mx-auto mb-4"></div>
              <h1 className="text-xl font-semibold text-gray-800 mb-2">Conectando con GitHub</h1>
            </>
          )}
          
          <p className="text-gray-600">{message}</p>

          {error && (
            <div className="mt-4">
              <button
                onClick={() => navigate('/auth/login')}
                className="w-full px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 font-medium"
              >
                Volver al Login
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
