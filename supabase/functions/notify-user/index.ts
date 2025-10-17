/**
 * Edge Function: notify-user
 * 
 * Envía notificaciones a usuarios
 * Método: POST
 * 
 * Request body:
 * {
 *   userId: string
 *   type: 'project_accepted' | 'project_rejected' | 'message' | 'payment_received'
 *   title: string
 *   message: string
 *   data?: Record<string, any>
 * }
 */

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.57.4'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface NotifyUserRequest {
  userId: string
  type: 'project_accepted' | 'project_rejected' | 'message' | 'payment_received'
  title: string
  message: string
  data?: Record<string, unknown>
}

interface NotifyUserResponse {
  success: boolean
  notificationId?: string
  error?: string
}

serve(async (req: Request) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // Verificar autenticación
    const token = req.headers.get('Authorization')?.replace('Bearer ', '')
    if (!token) {
      return new Response(
        JSON.stringify({ error: 'No authorization token' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Inicializar cliente de Supabase
    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')

    if (!supabaseUrl || !supabaseKey) {
      throw new Error('Missing Supabase configuration')
    }

    const supabase = createClient(supabaseUrl, supabaseKey)

    // Verificar token
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser(token)

    if (authError || !user) {
      return new Response(
        JSON.stringify({ error: 'Invalid token' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Parsear request
    const body: NotifyUserRequest = await req.json()
    const { userId, type, title, message, data } = body

    // Validar campos requeridos
    if (!userId || !type || !title || !message) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields: userId, type, title, message' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Validar tipo de notificación
    const validTypes = ['project_accepted', 'project_rejected', 'message', 'payment_received']
    if (!validTypes.includes(type)) {
      return new Response(
        JSON.stringify({ error: `Invalid notification type. Must be one of: ${validTypes.join(', ')}` }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Generar ID de notificación
    const notificationId = `notif-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    // Guardar notificación en la tabla (si existe)
    const { error: insertError } = await supabase
      .from('notifications')
      .insert({
        id: notificationId,
        user_id: userId,
        type,
        title,
        message,
        data,
        read: false,
        created_at: new Date().toISOString(),
      })
      .throwOnError()

    if (insertError) {
      console.warn('Could not save notification to database:', insertError)
      // No fallamos, solo logueamos
    }

    // En el futuro aquí iríamos a enviar push notifications
    // await sendPushNotification(userId, { title, message })

    const response: NotifyUserResponse = {
      success: true,
      notificationId,
    }

    return new Response(JSON.stringify(response), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    console.error('Error in notify-user function:', errorMessage)

    const response: NotifyUserResponse = {
      success: false,
      error: errorMessage,
    }

    return new Response(JSON.stringify(response), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
