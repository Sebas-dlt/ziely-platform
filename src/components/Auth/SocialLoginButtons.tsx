import { useState } from 'react'
import { useGoogleAuth } from '@/hooks/useGoogleAuth'
import { useGithubAuth } from '@/hooks/useGithubAuth'

interface SocialLoginButtonsProps {
  redirectTo?: string
  showEmail?: boolean
  onSuccess?: (provider: string) => void
}

export function SocialLoginButtons({
  redirectTo,
  showEmail = false,
  onSuccess
}: SocialLoginButtonsProps) {
  const { signInWithGoogle, loading: googleLoading, error: googleError } = useGoogleAuth()
  const { signInWithGithub, loading: githubLoading, error: githubError } = useGithubAuth()
  const [showErrors, setShowErrors] = useState(false)

  const handleGoogleClick = async () => {
    await signInWithGoogle({ redirectTo })
    onSuccess?.('google')
  }

  const handleGithubClick = async () => {
    await signInWithGithub({ redirectTo })
    onSuccess?.('github')
  }

  const isLoading = googleLoading || githubLoading

  return (
    <div className="space-y-4">
      {/* Error Messages */}
      {(googleError || githubError) && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800 text-sm font-medium">Error de autenticacion</p>
          {googleError && <p className="text-red-700 text-sm">{googleError}</p>}
          {githubError && <p className="text-red-700 text-sm">{githubError}</p>}
        </div>
      )}

      {/* Google Sign In Button */}
      <button
        onClick={handleGoogleClick}
        disabled={isLoading}
        className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="12" cy="12" r="10" strokeWidth="2" />
        </svg>
        {googleLoading ? 'Conectando con Google...' : 'Continuar con Google'}
      </button>

      {/* GitHub Sign In Button */}
      <button
        onClick={handleGithubClick}
        disabled={isLoading}
        className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
        {githubLoading ? 'Conectando con GitHub...' : 'Continuar con GitHub'}
      </button>

      {/* Divider */}
      {showEmail && (
        <>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">O</span>
            </div>
          </div>
          <p className="text-center text-sm text-gray-600">
            Usa tu correo electronico para continuar
          </p>
        </>
      )}

      {/* Footer */}
      <p className="text-center text-xs text-gray-500">
        Al continuar, aceptas nuestros{' '}
        <a href="/legal/terms" className="text-blue-600 hover:underline">
          Terminos de Servicio
        </a>{' '}
        y{' '}
        <a href="/legal/privacy" className="text-blue-600 hover:underline">
          Politica de Privacidad
        </a>
      </p>
    </div>
  )
}

export default SocialLoginButtons
