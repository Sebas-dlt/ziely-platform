/**
 * Test Component - Verificar que todos los hooks funcionan
 * 
 * Este componente prueba:
 * 1. useAuth - Autenticación
 * 2. useUserProfile - Perfil de usuario
 * 3. useAuthorization - Roles y permisos
 * 4. useProtectedRoute - Protección de rutas
 */
'use client'
import { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { useUserProfile } from '../../hooks/useUserProfile'
import { useAuthorization } from '../../hooks/useAuthorization'
import { useIsAuthenticated, useIsAdmin, useIsDeveloper, useIsClient } from '../../hooks/useProtectedRoute'

export function AuthenticationTestComponent() {
  const [testResults, setTestResults] = useState<Record<string, any>>({})

  // Test 1: useAuth
  const { user, session, loading: authLoading, error: authError } = useAuth()

  const testAuth = () => {
    const passed = user !== null || !authLoading
    setTestResults((prev) => ({ ...prev, useAuth: passed }))
    console.log('✅ Test useAuth:', passed)
    console.log('  - User:', user?.email || 'No logged in')
    console.log('  - Session:', session?.access_token ? '✓ Token exists' : 'No session')
    console.log('  - Error:', authError?.message || 'None')
  }

  // Test 2: useUserProfile
  const { profile, loading: profileLoading, error: profileError } = useUserProfile()

  const testUserProfile = () => {
    const passed = profile === null || (profile?.id && profile?.email)
    setTestResults((prev) => ({ ...prev, useUserProfile: passed }))
    console.log('✅ Test useUserProfile:', passed)
    console.log('  - Profile ID:', profile?.id || 'Not available')
    console.log('  - Email:', profile?.email || 'Not available')
    console.log('  - Role:', profile?.role || 'Not available')
    console.log('  - Error:', profileError?.message || 'None')
  }

  // Test 3: useAuthorization
  const { isAdmin, isClient, isDeveloper, can, userRole, isLoading: authzLoading } =
    useAuthorization()

  const testAuthorization = () => {
    const passed = userRole === null || ['admin', 'client', 'developer'].includes(userRole)
    setTestResults((prev) => ({ ...prev, useAuthorization: passed }))
    console.log('✅ Test useAuthorization:', passed)
    console.log('  - User Role:', userRole || 'Not determined')
    console.log('  - Is Admin:', isAdmin())
    console.log('  - Is Client:', isClient())
    console.log('  - Is Developer:', isDeveloper())
    console.log('  - Can create_project:', can('create_project'))
    console.log('  - Can apply_to_project:', can('apply_to_project'))
  }

  // Test 4: useProtectedRoute helpers
  const isAuthenticated = useIsAuthenticated()
  const isAdminUser = useIsAdmin()
  const isDeveloperUser = useIsDeveloper()
  const isClientUser = useIsClient()

  const testProtectedRoute = () => {
    const passed =
      typeof isAuthenticated === 'boolean' &&
      typeof isAdminUser === 'boolean' &&
      typeof isDeveloperUser === 'boolean' &&
      typeof isClientUser === 'boolean'

    setTestResults((prev) => ({ ...prev, useProtectedRoute: passed }))
    console.log('✅ Test useProtectedRoute:', passed)
    console.log('  - isAuthenticated:', isAuthenticated)
    console.log('  - isAdmin:', isAdminUser)
    console.log('  - isDeveloper:', isDeveloperUser)
    console.log('  - isClient:', isClientUser)
  }

  const runAllTests = () => {
    console.clear()
    console.log('🧪 INICIANDO TESTS DE AUTENTICACIÓN\n')
    testAuth()
    console.log()
    testUserProfile()
    console.log()
    testAuthorization()
    console.log()
    testProtectedRoute()
    console.log('\n✅ Todos los tests completados')
    console.log('Abre la consola (F12) para ver los resultados detallados')
  }

  const isLoading = authLoading || profileLoading || authzLoading

  return (
    <div
      style={{
        padding: '20px',
        margin: '20px',
        border: '2px solid #3b82f6',
        borderRadius: '8px',
        backgroundColor: '#f0f9ff',
      }}
    >
      <h2>🧪 Test de Autenticación (Paso 7)</h2>

      {isLoading && (
        <p style={{ color: '#059669' }}>
          ⏳ Cargando... Por favor espera a que se cargue toda la información
        </p>
      )}

      <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <button
          onClick={testAuth}
          style={{
            padding: '10px 20px',
            backgroundColor: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Test useAuth
        </button>

        <button
          onClick={testUserProfile}
          style={{
            padding: '10px 20px',
            backgroundColor: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Test useUserProfile
        </button>

        <button
          onClick={testAuthorization}
          style={{
            padding: '10px 20px',
            backgroundColor: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Test useAuthorization
        </button>

        <button
          onClick={testProtectedRoute}
          style={{
            padding: '10px 20px',
            backgroundColor: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Test useProtectedRoute
        </button>

        <button
          onClick={runAllTests}
          style={{
            padding: '10px 20px',
            backgroundColor: '#059669',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold',
          }}
        >
          ▶️ Ejecutar TODOS los Tests
        </button>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h3>📊 Resultados:</h3>
        <ul>
          <li>
            useAuth: {testResults.useAuth === undefined ? '⏳' : testResults.useAuth ? '✅' : '❌'}
          </li>
          <li>
            useUserProfile:{' '}
            {testResults.useUserProfile === undefined ? '⏳' : testResults.useUserProfile ? '✅' : '❌'}
          </li>
          <li>
            useAuthorization:{' '}
            {testResults.useAuthorization === undefined
              ? '⏳'
              : testResults.useAuthorization
                ? '✅'
                : '❌'}
          </li>
          <li>
            useProtectedRoute:{' '}
            {testResults.useProtectedRoute === undefined
              ? '⏳'
              : testResults.useProtectedRoute
                ? '✅'
                : '❌'}
          </li>
        </ul>
      </div>

      <div style={{ marginTop: '20px', padding: '15px', backgroundColor: 'white', borderRadius: '4px' }}>
        <h3>📝 Estado Actual:</h3>
        <p>
          <strong>Usuario:</strong> {user?.email || 'No logueado'}
        </p>
        <p>
          <strong>Rol:</strong> {userRole || 'No determinado'}
        </p>
        <p>
          <strong>Autenticado:</strong> {isAuthenticated ? '✅ Sí' : '❌ No'}
        </p>
        <p>
          <strong>Admin:</strong> {isAdminUser ? '✅' : '❌'}
        </p>
        <p>
          <strong>Cliente:</strong> {isClientUser ? '✅' : '❌'}
        </p>
        <p>
          <strong>Desarrollador:</strong> {isDeveloperUser ? '✅' : '❌'}
        </p>
      </div>

      <details style={{ marginTop: '20px' }}>
        <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>
          📋 Ver detalles de errores
        </summary>
        <pre
          style={{
            backgroundColor: '#fee2e2',
            padding: '10px',
            borderRadius: '4px',
            marginTop: '10px',
            overflow: 'auto',
          }}
        >
          {authError?.message && `useAuth Error: ${authError.message}\n`}
          {profileError?.message && `useUserProfile Error: ${profileError.message}`}
          {!authError && !profileError && 'Sin errores ✅'}
        </pre>
      </details>

      <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#fef3c7', borderRadius: '4px' }}>
        <strong>💡 Instrucciones:</strong>
        <ol>
          <li>
            Abre la consola del navegador con <code>F12</code>
          </li>
          <li>
            Haz click en <strong>"▶️ Ejecutar TODOS los Tests"</strong>
          </li>
          <li>
            Verifica que todos los tests muestren ✅ en los resultados
          </li>
          <li>
            Comprueba que los logs en la consola muestren la información correcta
          </li>
          <li>
            Si ves ❌, revisa los errores en la sección de "Ver detalles de errores"
          </li>
        </ol>
      </div>
    </div>
  )
}
