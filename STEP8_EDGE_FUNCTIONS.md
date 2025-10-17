# PASO 8: Edge Functions (Serverless) ✅

**Fecha**: 16 de Octubre, 2025  
**Estado**: ✅ COMPLETADO

## 📁 Estructura Creada

```
supabase/functions/
├── send-email/
│   └── index.ts              ✅ Enviar emails
├── notify-user/
│   └── index.ts              ✅ Notificaciones
├── handle-webhook/
│   └── index.ts              ✅ Webhooks
└── README.md                 (opcional)

src/lib/supabase/
├── edge-functions.ts         ✅ Cliente para llamar functions
└── ... (archivos existentes)
```

## 📋 Edge Functions Creadas

### 1. **send-email** - Enviar Emails

**Propósito**: Enviar emails a través de Resend o SendGrid

**Endpoint**: `https://<project-ref>.supabase.co/functions/v1/send-email`

**Método**: POST

**Request Body**:
```typescript
{
  to: string              // Email del destinatario
  subject: string         // Asunto del email
  htmlContent: string     // Contenido HTML
  templateId?: string     // ID de plantilla (opcional)
}
```

**Response**:
```typescript
{
  success: boolean
  messageId?: string      // ID del mensaje enviado
  error?: string          // Mensaje de error si falla
}
```

**Características**:
- ✅ Verifica autenticación con JWT
- ✅ Valida email del destinatario
- ✅ Soporta Resend o modo simulado
- ✅ Manejo completo de errores
- ✅ CORS habilitado

**Requisitos**:
- Variable de entorno: `RESEND_API_KEY` (opcional)
- Token JWT valido en header `Authorization: Bearer <token>`

**Ejemplo de Uso**:
```typescript
import { callSendEmail } from '@/lib/supabase/edge-functions'

const { messageId } = await callSendEmail({
  to: 'user@example.com',
  subject: 'Bienvenido a Ziely',
  htmlContent: '<h1>¡Hola!</h1><p>Bienvenido a nuestra plataforma</p>'
})
```

---

### 2. **notify-user** - Notificaciones

**Propósito**: Enviar notificaciones a usuarios

**Endpoint**: `https://<project-ref>.supabase.co/functions/v1/notify-user`

**Método**: POST

**Request Body**:
```typescript
{
  userId: string                 // ID del usuario destino
  type: 'project_accepted'       // Tipo de notificación
       | 'project_rejected'
       | 'message'
       | 'payment_received'
  title: string                  // Título de notificación
  message: string                // Mensaje de notificación
  data?: Record<string, any>     // Datos adicionales (opcional)
}
```

**Response**:
```typescript
{
  success: boolean
  notificationId?: string        // ID de la notificación
  error?: string
}
```

**Características**:
- ✅ Verifica autenticación
- ✅ Valida tipo de notificación
- ✅ Guarda en base de datos
- ✅ Preparado para push notifications futuras
- ✅ Soporta datos personalizados

**Tipos de Notificación**:
| Tipo | Uso |
|------|-----|
| `project_accepted` | Proyecto aceptado por desarrollador |
| `project_rejected` | Proyecto rechazado |
| `message` | Nuevo mensaje recibido |
| `payment_received` | Pago recibido |

**Ejemplo de Uso**:
```typescript
import { callNotifyUser } from '@/lib/supabase/edge-functions'

const { notificationId } = await callNotifyUser({
  userId: 'user-id-123',
  type: 'project_accepted',
  title: 'Proyecto Aceptado',
  message: 'Tu solicitud para el proyecto "App Móvil" ha sido aceptada',
  data: { projectId: 'proj-123', amount: 5000 }
})
```

---

### 3. **handle-webhook** - Webhooks

**Propósito**: Procesar webhooks de terceros (Stripe, etc)

**Endpoint**: `https://<project-ref>.supabase.co/functions/v1/handle-webhook`

**Método**: POST

**Headers Requeridos**:
```
x-webhook-signature: <signature-hash>
```

**Request Body**:
```typescript
{
  type: string                   // Tipo de evento
  data: Record<string, any>      // Datos del evento
}
```

**Eventos Soportados**:
- `stripe.payment_intent.succeeded` - Pago exitoso
- `stripe.payment_intent.payment_failed` - Pago fallido
- `user.created` - Usuario creado

**Response**:
```typescript
{
  success: boolean
}
```

**Características**:
- ✅ Verifica firma del webhook
- ✅ Procesa pagos de Stripe
- ✅ Actualiza transacciones automáticamente
- ✅ Manejo de eventos múltiples

**Verificación de Firma**:
```typescript
import { sendWebhook } from '@/lib/supabase/edge-functions'

await sendWebhook(
  'https://tu-app.com/webhook',
  { type: 'payment.completed', data: { id: '123' } },
  'webhook-secret'
)
```

---

## 🚀 Cómo Usar las Edge Functions

### Opción 1: Desde React (Recomendado)

```typescript
import { callSendEmail, callNotifyUser } from '@/lib/supabase/edge-functions'

export function MyComponent() {
  const handleSendEmail = async () => {
    try {
      const { messageId } = await callSendEmail({
        to: 'user@example.com',
        subject: 'Test Email',
        htmlContent: '<h1>Test</h1>'
      })
      console.log('Email sent:', messageId)
    } catch (error) {
      console.error('Failed to send email:', error)
    }
  }

  return <button onClick={handleSendEmail}>Send Email</button>
}
```

### Opción 2: Desde Server Action

```typescript
'use server'

import { callSendEmail } from '@/lib/supabase/edge-functions'

export async function sendWelcomeEmail(email: string) {
  await callSendEmail({
    to: email,
    subject: 'Welcome to Ziely',
    htmlContent: '<h1>Welcome!</h1>'
  })
}
```

### Opción 3: Desde TypeScript

```typescript
import { useSupabase } from '@/lib/supabase/client'

const supabase = useSupabase()

const { data, error } = await supabase.functions.invoke('send-email', {
  body: {
    to: 'user@example.com',
    subject: 'Test',
    htmlContent: '<h1>Test</h1>'
  }
})
```

---

## 🔧 Configuración

### Variables de Entorno Requeridas

```bash
# En supabase/functions/.env (o en Supabase Dashboard)

# Para send-email function
RESEND_API_KEY=your_resend_api_key

# Para handle-webhook function
WEBHOOK_SECRET=your_webhook_secret
```

### Configurar en Supabase Dashboard

1. Ve a: https://supabase.com/dashboard
2. Selecciona tu proyecto
3. Navega a: Functions → settings
4. Agrega las variables de entorno

---

## 🧪 Probar las Edge Functions

### Test 1: send-email

```bash
# Opción 1: Con curl
curl -X POST https://oycdquedmkwzdjeyowlv.supabase.co/functions/v1/send-email \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "to": "test@example.com",
    "subject": "Test Email",
    "htmlContent": "<h1>Test</h1>"
  }'

# Opción 2: Con Supabase CLI
supabase functions invoke send-email --env-file supabase/.env.local
```

### Test 2: notify-user

```bash
curl -X POST https://oycdquedmkwzdjeyowlv.supabase.co/functions/v1/notify-user \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-id",
    "type": "message",
    "title": "New Message",
    "message": "You have a new message"
  }'
```

---

## 📊 Monitorear Edge Functions

### Ver Logs en Supabase Dashboard

1. Ve a: https://supabase.com/dashboard
2. Proyecto → Functions
3. Selecciona la función
4. Pestaña: "Logs"

### Ver Logs Localmente

```bash
supabase functions list
supabase functions invoke send-email --local
```

---

## ✅ Checklist Paso 8

- [x] Crear función send-email
- [x] Crear función notify-user
- [x] Crear función handle-webhook
- [x] Crear cliente de Edge Functions
- [x] Agregar ejemplos de uso
- [x] Documentación completa

---

## 🎯 Próximos Pasos

### PASO 9: OAuth Integration
- Implementar Google Sign-In
- Implementar GitHub Login
- Social login completo

### PASO 10: Pagos
- Integración con Stripe
- Procesamiento de pagos
- Webhooks de Stripe

### PASO 11: Real-time Updates
- Suscripciones Supabase
- WebSockets
- Live notifications

---

## 📝 Notas Importantes

1. **Autenticación**: Todas las funciones requieren JWT válido
2. **CORS**: Está habilitado para todos los orígenes
3. **Logs**: Revisa los logs si algo falla
4. **Variables de Entorno**: Configúralas en Supabase Dashboard
5. **Rate Limiting**: Supabase tiene límites por defecto

---

**¿Estamos listos para continuar con Paso 9: OAuth Integration? 🚀**
