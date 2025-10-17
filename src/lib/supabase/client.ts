/**
 * Cliente de Supabase para el navegador (Client-side)
 * Uso: useEffect, event handlers, componentes React
 */

import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import { SUPABASE_CONFIG } from './config'

export function createClient() {
  if (!SUPABASE_CONFIG.url || !SUPABASE_CONFIG.anonKey) {
    throw new Error(
      'Supabase URL and Anonymous Key are required. ' +
        'Check your environment variables: VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY'
    )
  }

  return createSupabaseClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey)
}

// Instancia singleton para usar en toda la app
let clientInstance: ReturnType<typeof createClient> | null = null

export function getSupabaseClient() {
  if (!clientInstance) {
    clientInstance = createClient()
  }
  return clientInstance
}

/**
 * Hook para usar en componentes React
 * @example
 * const supabase = useSupabase()
 * const { data } = await supabase.from('profiles').select('*')
 */
export function useSupabase() {
  return getSupabaseClient()
}
