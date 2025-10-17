/**
 * Authentication Hook
 * 
 * Hook principal para manejo de autenticación con Supabase
 * Proporciona: user, session, signIn, signUp, signOut, loading, error
 */

import { useEffect, useState, useCallback } from 'react'
import { useSupabase } from '../lib/supabase/client'
import type { User, Session } from '@supabase/supabase-js'

interface UseAuthReturn {
  user: User | null
  session: Session | null
  loading: boolean
  error: Error | null
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, metadata?: Record<string, unknown>) => Promise<void>
  signOut: () => Promise<void>
  signInWithOAuth: (provider: 'google' | 'github') => Promise<void>
  resetPassword: (email: string) => Promise<void>
}

export function useAuth(): UseAuthReturn {
  const supabase = useSupabase()
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  // Obtener sesión al montar el componente
  useEffect(() => {
    const getSession = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession()
        setSession(session)
        setUser(session?.user ?? null)
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Error getting session'))
      } finally {
        setLoading(false)
      }
    }

    getSession()

    // Escuchar cambios de autenticación
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event: any, session: Session | null) => {
      setSession(session)
      setUser(session?.user ?? null)
    })

    return () => subscription?.unsubscribe()
  }, [supabase])

  const signIn = useCallback(
    async (email: string, password: string) => {
      setLoading(true)
      setError(null)
      try {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        })
        if (signInError) throw signInError
      } catch (err) {
        const error = err instanceof Error ? err : new Error('Error signing in')
        setError(error)
        throw error
      } finally {
        setLoading(false)
      }
    },
    [supabase]
  )

  const signUp = useCallback(
    async (email: string, password: string, metadata?: Record<string, unknown>) => {
      setLoading(true)
      setError(null)
      try {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: metadata,
          },
        })
        if (signUpError) throw signUpError
      } catch (err) {
        const error = err instanceof Error ? err : new Error('Error signing up')
        setError(error)
        throw error
      } finally {
        setLoading(false)
      }
    },
    [supabase]
  )

  const signOut = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const { error: signOutError } = await supabase.auth.signOut()
      if (signOutError) throw signOutError
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Error signing out')
      setError(error)
      throw error
    } finally {
      setLoading(false)
    }
  }, [supabase])

  const signInWithOAuth = useCallback(
    async (provider: 'google' | 'github') => {
      setLoading(true)
      setError(null)
      try {
        const redirectTo = `${window.location.origin}/auth/${provider}/callback`
        console.log(`OAuth redirect configured for ${provider}:`, redirectTo)
        
        const { error: oauthError } = await supabase.auth.signInWithOAuth({
          provider,
          options: {
            redirectTo,
            skipBrowserRedirect: false,
          },
        })
        if (oauthError) throw oauthError
      } catch (err) {
        const error = err instanceof Error ? err : new Error('Error signing in with OAuth')
        setError(error)
        throw error
      } finally {
        setLoading(false)
      }
    },
    [supabase]
  )

  const resetPassword = useCallback(
    async (email: string) => {
      setLoading(true)
      setError(null)
      try {
        const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/auth/reset-password`,
        })
        if (resetError) throw resetError
      } catch (err) {
        const error = err instanceof Error ? err : new Error('Error resetting password')
        setError(error)
        throw error
      } finally {
        setLoading(false)
      }
    },
    [supabase]
  )

  return {
    user,
    session,
    loading,
    error,
    signIn,
    signUp,
    signOut,
    signInWithOAuth,
    resetPassword,
  }
}
