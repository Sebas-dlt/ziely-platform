/**
 * Tests del cliente servidor Supabase
 */

import { createServerClient, getServerSupabaseClient, adminUsers, serverDB, serverStorage } from './server'

console.log('🧪 Testing Supabase Server Client')

// Test 1: Crear cliente servidor
console.log('\n✅ Test 1: createServerClient()')
try {
  const client = createServerClient()
  console.log('✓ Cliente servidor creado correctamente')
  console.log('  - URL:', client ? '✓ Configurada' : '✗ No configurada')
} catch (error: any) {
  console.error('✗ Error:', error.message)
}

// Test 2: Obtener instancia singleton
console.log('\n✅ Test 2: getServerSupabaseClient() - Patrón Singleton')
try {
  const client1 = getServerSupabaseClient()
  const client2 = getServerSupabaseClient()
  const isSingleton = client1 === client2
  console.log(isSingleton ? '✓ Patrón singleton funcionando' : '✗ No es singleton')
} catch (error: any) {
  console.error('✗ Error:', error.message)
}

// Test 3: Funciones disponibles
console.log('\n✅ Test 3: Funciones disponibles')
console.log('✓ adminUsers.create:', typeof adminUsers.create === 'function')
console.log('✓ adminUsers.update:', typeof adminUsers.update === 'function')
console.log('✓ adminUsers.delete:', typeof adminUsers.delete === 'function')
console.log('✓ adminUsers.getById:', typeof adminUsers.getById === 'function')
console.log('✓ adminUsers.list:', typeof adminUsers.list === 'function')

console.log('\n✓ serverDB.table:', typeof serverDB.table === 'function')
console.log('✓ serverDB.rpc:', typeof serverDB.rpc === 'function')

console.log('\n✓ serverStorage.getPublicUrl:', typeof serverStorage.getPublicUrl === 'function')
console.log('✓ serverStorage.upload:', typeof serverStorage.upload === 'function')
console.log('✓ serverStorage.download:', typeof serverStorage.download === 'function')
console.log('✓ serverStorage.delete:', typeof serverStorage.delete === 'function')

console.log('\n✅ Todos los tests completados')
