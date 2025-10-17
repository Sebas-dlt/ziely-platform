/**
 * User Profile Hook
 * 
 * Hook para manejo del perfil de usuario en Supabase
 * Proporciona: profile, loading, error, updateProfile, uploadAvatar
 */

import { useEffect, useState, useCallback } from 'react'
import { useAuth } from './useAuth'
import { useSupabase } from '../lib/supabase/client'

interface UserProfile {
  id: string
  email: string
  full_name: string | null
  avatar_url: string | null
  role: 'admin' | 'client' | 'developer'
  metadata: Record<string, unknown> | null
  created_at: string
  updated_at: string
}

interface UseUserProfileReturn {
  profile: UserProfile | null
  loading: boolean
  error: Error | null
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>
  uploadAvatar: (file: File) => Promise<string>
}

export function useUserProfile(): UseUserProfileReturn {
  const { user } = useAuth()
  const supabase = useSupabase()
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  // Cargar perfil del usuario
  useEffect(() => {
    const loadProfile = async () => {
      if (!user) {
        setProfile(null)
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        const { data, error: fetchError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single()

        if (fetchError) throw fetchError
        setProfile(data as UserProfile)
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Error loading profile'))
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [user, supabase])

  const updateProfile = useCallback(
    async (updates: Partial<UserProfile>) => {
      if (!user) throw new Error('No user logged in')

      setLoading(true)
      setError(null)

      try {
        const { error: updateError } = await supabase
          .from('profiles')
          .update(updates)
          .eq('id', user.id)

        if (updateError) throw updateError

        // Actualizar estado local
        setProfile((prev) => (prev ? { ...prev, ...updates } : null))
      } catch (err) {
        const error = err instanceof Error ? err : new Error('Error updating profile')
        setError(error)
        throw error
      } finally {
        setLoading(false)
      }
    },
    [user, supabase]
  )

  const uploadAvatar = useCallback(
    async (file: File) => {
      if (!user) throw new Error('No user logged in')

      setLoading(true)
      setError(null)

      try {
        // Generar nombre único
        const fileName = `${user.id}-${Date.now()}-${file.name}`
        const filePath = `${user.id}/${fileName}`

        // Subir archivo
        const { error: uploadError } = await supabase.storage
          .from('avatars')
          .upload(filePath, file, {
            cacheControl: '3600',
            upsert: false,
          })

        if (uploadError) throw uploadError

        // Obtener URL pública
        const { data } = supabase.storage.from('avatars').getPublicUrl(filePath)
        const publicUrl = data.publicUrl

        // Actualizar perfil con nueva URL
        await updateProfile({ avatar_url: publicUrl })

        return publicUrl
      } catch (err) {
        const error = err instanceof Error ? err : new Error('Error uploading avatar')
        setError(error)
        throw error
      } finally {
        setLoading(false)
      }
    },
    [user, supabase, updateProfile]
  )

  return {
    profile,
    loading,
    error,
    updateProfile,
    uploadAvatar,
  }
}
