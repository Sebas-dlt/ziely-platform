import { useState, useCallback } from 'react'
import { useSupabase } from '@/lib/supabase/client'
import { useNavigate } from 'react-router-dom'

export interface GoogleAuthState {
  loading: boolean
  error: string | null
  user: any | null
}

export function useGoogleAuth() {
  const supabase = useSupabase()
  const navigate = useNavigate()
  const [state, setState] = useState<GoogleAuthState>({
    loading: false,
    error: null,
    user: null
  })

  const signInWithGoogle = useCallback(async (options?: { redirectTo?: string }) => {
    setState({ loading: true, error: null, user: null })
    
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: options?.redirectTo || `${window.location.origin}/auth/google/callback`
        }
      })

      if (error) {
        throw new Error(error.message)
      }

      if (data?.url) {
        window.location.href = data.url
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error signing in with Google'
      setState(prev => ({ ...prev, error: errorMessage, loading: false }))
    }
  }, [supabase])

  const handleGoogleCallback = useCallback(async () => {
    setState({ loading: true, error: null, user: null })
    
    try {
      // Supabase maneja automáticamente el callback mediante el URL
      const { data: { session }, error } = await supabase.auth.getSession()

      if (error) throw error

      if (session?.user) {
        setState(prev => ({
          ...prev,
          user: session.user,
          loading: false
        }))
        return session.user
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error processing Google callback'
      setState(prev => ({ ...prev, error: errorMessage, loading: false }))
    }
  }, [supabase])

  const signOut = useCallback(async () => {
    setState({ loading: true, error: null, user: null })
    
    try {
      const { error } = await supabase.auth.signOut()
      
      if (error) throw error
      
      setState({ loading: false, error: null, user: null })
      navigate('/auth/login')
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error signing out'
      setState(prev => ({ ...prev, error: errorMessage, loading: false }))
    }
  }, [supabase, navigate])

  return {
    ...state,
    signInWithGoogle,
    handleGoogleCallback,
    signOut
  }
}
