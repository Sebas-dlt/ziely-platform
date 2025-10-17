/**
 * Edge Functions Client
 * 
 * Cliente para llamar Edge Functions desde React
 */

import { useSupabase } from './client'

interface SendEmailParams {
  to: string
  subject: string
  htmlContent: string
  templateId?: string
}

interface NotifyUserParams {
  userId: string
  type: 'project_accepted' | 'project_rejected' | 'message' | 'payment_received'
  title: string
  message: string
  data?: Record<string, unknown>
}

/**
 * Llamar Edge Function: send-email
 */
export async function callSendEmail(params: SendEmailParams): Promise<{ messageId: string }> {
  const supabase = useSupabase()

  const { data: sessionData } = await supabase.auth.getSession()
  if (!sessionData.session) {
    throw new Error('No authenticated session')
  }

  const { data, error } = await supabase.functions.invoke('send-email', {
    body: params,
    headers: {
      Authorization: `Bearer ${sessionData.session.access_token}`,
    },
  })

  if (error) {
    throw new Error(`Failed to send email: ${error.message}`)
  }

  if (!data.success) {
    throw new Error(`Email send failed: ${data.error}`)
  }

  return { messageId: data.messageId }
}

/**
 * Llamar Edge Function: notify-user
 */
export async function callNotifyUser(params: NotifyUserParams): Promise<{ notificationId: string }> {
  const supabase = useSupabase()

  const { data: sessionData } = await supabase.auth.getSession()
  if (!sessionData.session) {
    throw new Error('No authenticated session')
  }

  const { data, error } = await supabase.functions.invoke('notify-user', {
    body: params,
    headers: {
      Authorization: `Bearer ${sessionData.session.access_token}`,
    },
  })

  if (error) {
    throw new Error(`Failed to notify user: ${error.message}`)
  }

  if (!data.success) {
    throw new Error(`Notification failed: ${data.error}`)
  }

  return { notificationId: data.notificationId }
}

/**
 * Enviar webhook (normalmente desde el servidor, no desde cliente)
 */
export async function sendWebhook(
  webhookUrl: string,
  event: { type: string; data: Record<string, unknown> },
  secret: string
): Promise<void> {
  const body = JSON.stringify(event)
  
  // Generar signature
  const encoder = new TextEncoder()
  const data = encoder.encode(body + secret)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  const signature = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('')

  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-webhook-signature': signature,
    },
    body,
  })

  if (!response.ok) {
    throw new Error(`Webhook failed with status ${response.status}`)
  }
}
