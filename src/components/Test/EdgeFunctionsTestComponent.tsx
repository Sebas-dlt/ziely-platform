import { useState } from 'react'
import { callSendEmail, callNotifyUser, sendWebhook } from '@/lib/supabase/edge-functions'

export function EdgeFunctionsTestComponent() {
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<Record<string, any>>({})

  const testSendEmail = async () => {
    setLoading(true)
    try {
      const result = await callSendEmail({
        to: 'test@ziely.dev',
        subject: 'Ziely Test Email',
        htmlContent: '<h1>Esto es una prueba</h1><p>Email desde Edge Functions</p>'
      })
      setResults(prev => ({ ...prev, email: { success: true, data: result } }))
      console.log('✅ Email test passed:', result)
    } catch (error) {
      setResults(prev => ({ ...prev, email: { success: false, error: String(error) } }))
      console.error('❌ Email test failed:', error)
    } finally {
      setLoading(false)
    }
  }

  const testNotifyUser = async () => {
    setLoading(true)
    try {
      const result = await callNotifyUser({
        userId: 'test-user-123',
        type: 'message',
        title: 'Notificación de Prueba',
        message: 'Esta es una notificación desde Edge Functions'
      })
      setResults(prev => ({ ...prev, notify: { success: true, data: result } }))
      console.log('✅ Notification test passed:', result)
    } catch (error) {
      setResults(prev => ({ ...prev, notify: { success: false, error: String(error) } }))
      console.error('❌ Notification test failed:', error)
    } finally {
      setLoading(false)
    }
  }

  const testWebhook = async () => {
    setLoading(true)
    try {
      const result = await sendWebhook(
        'https://webhook.site/your-unique-id',
        { type: 'test.event', data: { message: 'Test webhook from Ziely' } },
        'test-secret'
      )
      setResults(prev => ({ ...prev, webhook: { success: true, data: result } }))
      console.log('✅ Webhook test passed:', result)
    } catch (error) {
      setResults(prev => ({ ...prev, webhook: { success: false, error: String(error) } }))
      console.error('❌ Webhook test failed:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold mb-2">PASO 8: Edge Functions Tests</h1>
        <p className="text-gray-600 mb-6">Verifica que las Edge Functions funcionan correctamente</p>

        <div className="space-y-4">
          {/* Test 1: Send Email */}
          <div className="border rounded-lg p-4">
            <h2 className="text-xl font-semibold mb-3">Test: send-email</h2>
            <button
              onClick={testSendEmail}
              disabled={loading}
              className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white px-4 py-2 rounded font-medium"
            >
              {loading ? 'Enviando...' : 'Enviar Email de Prueba'}
            </button>
            {results.email && (
              <div className={`mt-3 p-3 rounded ${results.email.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {results.email.success ? (
                  <>
                    <p className="font-semibold">Email enviado exitosamente</p>
                    <p className="text-sm mt-1">ID: {results.email.data?.messageId}</p>
                  </>
                ) : (
                  <>
                    <p className="font-semibold">Error al enviar email</p>
                    <p className="text-sm mt-1">{results.email.error}</p>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Test 2: Notify User */}
          <div className="border rounded-lg p-4">
            <h2 className="text-xl font-semibold mb-3">Test: notify-user</h2>
            <button
              onClick={testNotifyUser}
              disabled={loading}
              className="bg-purple-500 hover:bg-purple-600 disabled:bg-gray-400 text-white px-4 py-2 rounded font-medium"
            >
              {loading ? 'Enviando...' : 'Enviar Notificación de Prueba'}
            </button>
            {results.notify && (
              <div className={`mt-3 p-3 rounded ${results.notify.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {results.notify.success ? (
                  <>
                    <p className="font-semibold">Notificacion creada exitosamente</p>
                    <p className="text-sm mt-1">ID: {results.notify.data?.notificationId}</p>
                  </>
                ) : (
                  <>
                    <p className="font-semibold">Error al crear notificacion</p>
                    <p className="text-sm mt-1">{results.notify.error}</p>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Test 3: Webhook */}
          <div className="border rounded-lg p-4">
            <h2 className="text-xl font-semibold mb-3">Test: handle-webhook</h2>
            <p className="text-gray-600 text-sm mb-3">
              Nota: Para probar completamente, usa <code className="bg-gray-100 px-2 py-1 rounded">webhook.site</code>
            </p>
            <button
              onClick={testWebhook}
              disabled={loading}
              className="bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white px-4 py-2 rounded font-medium"
            >
              {loading ? 'Enviando...' : 'Enviar Webhook de Prueba'}
            </button>
            {results.webhook && (
              <div className={`mt-3 p-3 rounded ${results.webhook.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {results.webhook.success ? (
                  <>
                    <p className="font-semibold">Webhook enviado exitosamente</p>
                  </>
                ) : (
                  <>
                    <p className="font-semibold">Error al enviar webhook</p>
                    <p className="text-sm mt-1">{results.webhook.error}</p>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Summary */}
        <div className="mt-6 pt-6 border-t">
          <h3 className="font-semibold mb-3">Resumen de Tests:</h3>
          <div className="space-y-2 text-sm">
            {Object.entries(results).length === 0 ? (
              <p className="text-gray-500">Haz clic en los botones para ejecutar tests...</p>
            ) : (
              Object.entries(results).map(([test, result]) => (
                <div key={test} className="flex items-center gap-2">
                  <span>{result.success ? 'OK' : 'FAIL'}</span>
                  <span className="capitalize font-medium">{test}:</span>
                  <span>{result.success ? 'PASSED' : 'FAILED'}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded p-4 text-sm">
          <p className="font-semibold mb-2">Instrucciones:</p>
          <ol className="list-decimal list-inside space-y-1 text-gray-700">
            <li>Debes estar autenticado para ejecutar los tests</li>
            <li>Haz clic en cada botón para probar la Edge Function</li>
            <li>Revisa la consola (F12) para mas detalles</li>
            <li>Si ves errores, revisa los logs en Supabase Dashboard</li>
          </ol>
        </div>
      </div>
    </div>
  )
}

export default EdgeFunctionsTestComponent
