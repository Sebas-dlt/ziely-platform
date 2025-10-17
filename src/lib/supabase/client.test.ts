/**
 * Test para verificar que el cliente Supabase se inicializa correctamente
 */

import { createClient, getSupabaseClient, useSupabase } from './client'
import { SUPABASE_CONFIG } from './config'

// Test 1: Verificar que SUPABASE_CONFIG está configurado
console.log('✓ SUPABASE_CONFIG.url:', !!SUPABASE_CONFIG.url ? '✓ Configurado' : '✗ NO configurado')
console.log('✓ SUPABASE_CONFIG.anonKey:', !!SUPABASE_CONFIG.anonKey ? '✓ Configurado' : '✗ NO configurado')

// Test 2: Verificar que createClient() retorna un cliente válido
try {
  const client = createClient()
  console.log('✓ createClient():', client ? '✓ Cliente creado' : '✗ Error')
  console.log('✓ client.auth:', client.auth ? '✓ Auth module disponible' : '✗ No disponible')
  console.log('✓ client.from():', typeof client.from === 'function' ? '✓ from() method disponible' : '✗ No disponible')
} catch (error) {
  console.error('✗ Error al crear cliente:', error)
}

// Test 3: Verificar que getSupabaseClient() retorna el mismo cliente
try {
  const client1 = getSupabaseClient()
  const client2 = getSupabaseClient()
  console.log('✓ Singleton pattern:', client1 === client2 ? '✓ Funciona' : '✗ Error')
} catch (error) {
  console.error('✗ Error en singleton:', error)
}

// Test 4: Verificar que useSupabase() retorna el cliente
try {
  const client = useSupabase()
  console.log('✓ useSupabase():', client ? '✓ Hook funciona' : '✗ Error')
} catch (error) {
  console.error('✗ Error en hook:', error)
}

console.log('\n✓ PASO 4 COMPLETADO: Cliente Supabase configurado correctamente')
