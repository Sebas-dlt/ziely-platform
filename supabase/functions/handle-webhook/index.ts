/**
 * Edge Function: handle-webhook
 * 
 * Maneja webhooks de terceros (Stripe, etc)
 * Método: POST
 * 
 * Verifica firma de webhook y procesa eventos
 */

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.57.4'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface WebhookEvent {
  type: string
  data: Record<string, unknown>
}

serve(async (req: Request) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // Obtener signature del header
    const signature = req.headers.get('x-webhook-signature')
    if (!signature) {
      return new Response(
        JSON.stringify({ error: 'Missing webhook signature' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Obtener body como texto
    const body = await req.text()

    // Verificar firma (simple hash para demostración)
    const secret = Deno.env.get('WEBHOOK_SECRET') || 'default-secret'
    const expectedSignature = await generateSignature(body, secret)

    if (signature !== expectedSignature) {
      return new Response(
        JSON.stringify({ error: 'Invalid webhook signature' }),
        { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Parsear evento
    const event: WebhookEvent = JSON.parse(body)

    // Inicializar Supabase
    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')

    if (!supabaseUrl || !supabaseKey) {
      throw new Error('Missing Supabase configuration')
    }

    const supabase = createClient(supabaseUrl, supabaseKey)

    // Procesar según tipo de evento
    switch (event.type) {
      case 'stripe.payment_intent.succeeded':
        await handlePaymentSucceeded(supabase, event.data)
        break

      case 'stripe.payment_intent.payment_failed':
        await handlePaymentFailed(supabase, event.data)
        break

      case 'user.created':
        await handleUserCreated(supabase, event.data)
        break

      default:
        console.log(`Unknown webhook event: ${event.type}`)
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    console.error('Error in webhook handler:', errorMessage)

    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})

// Funciones auxiliares
async function generateSignature(body: string, secret: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(body + secret)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  const hashHex = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('')
  return hashHex
}

async function handlePaymentSucceeded(supabase: any, data: Record<string, unknown>) {
  console.log('Processing payment succeeded event:', data)

  // Actualizar transacción en base de datos
  const { error } = await supabase
    .from('transactions')
    .update({ status: 'completed' })
    .eq('transaction_id', data.id)

  if (error) {
    console.error('Error updating transaction:', error)
  }
}

async function handlePaymentFailed(supabase: any, data: Record<string, unknown>) {
  console.log('Processing payment failed event:', data)

  // Actualizar transacción como fallida
  const { error } = await supabase
    .from('transactions')
    .update({ status: 'failed' })
    .eq('transaction_id', data.id)

  if (error) {
    console.error('Error updating transaction:', error)
  }
}

async function handleUserCreated(supabase: any, data: Record<string, unknown>) {
  console.log('Processing user created event:', data)

  // Aquí podrías ejecutar lógica cuando se crea un usuario
  // Por ejemplo, crear un perfil de desarrollador automáticamente
}
