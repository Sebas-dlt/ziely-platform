/**
 * Server-side Supabase Client
 * 
 * Este archivo proporciona funciones para usar Supabase en el servidor.
 * Usa la Service Role Key para operaciones que requieren privilegios elevados.
 * 
 * ⚠️ NUNCA exposes estas funciones directamente al cliente
 * Solo úsalas en server actions o en funciones del servidor
 */

import { createClient } from '@supabase/supabase-js'
import { SUPABASE_CONFIG } from './config'

let serverClientInstance: any = null

/**
 * Crear cliente del servidor con Service Role Key
 * 
 * @returns Instancia de Supabase con permisos de administrador
 * @throws Error si las variables de entorno no están configuradas
 */
export function createServerClient() {
  if (!SUPABASE_CONFIG.url) {
    throw new Error('VITE_SUPABASE_URL no está configurada')
  }

  if (!SUPABASE_CONFIG.serviceKey) {
    throw new Error('VITE_SUPABASE_SERVICE_ROLE_KEY no está configurada')
  }

  const client = createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.serviceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  })

  return client
}

/**
 * Obtener instancia singleton del cliente servidor
 * 
 * @returns Instancia reutilizable del cliente servidor
 */
export function getServerSupabaseClient() {
  if (!serverClientInstance) {
    serverClientInstance = createServerClient()
  }
  return serverClientInstance
}

/**
 * Operaciones de usuario (Admin)
 */
export const adminUsers = {
  /**
   * Crear un nuevo usuario en Supabase Auth
   * 
   * @param email Email del usuario
   * @param password Contraseña temporal
   * @param metadata Datos adicionales del usuario
   * @returns Datos del usuario creado
   */
  async create(
    email: string,
    password: string,
    metadata?: Record<string, any>
  ) {
    const supabase = getServerSupabaseClient()

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: metadata,
    })

    if (error) throw error
    return data
  },

  /**
   * Actualizar datos de un usuario
   * 
   * @param userId ID del usuario
   * @param updates Campos a actualizar
   * @returns Usuario actualizado
   */
  async update(userId: string, updates: Record<string, any>) {
    const supabase = getServerSupabaseClient()

    const { data, error } = await supabase.auth.admin.updateUserById(userId, {
      user_metadata: updates,
    })

    if (error) throw error
    return data
  },

  /**
   * Eliminar un usuario
   * 
   * @param userId ID del usuario a eliminar
   */
  async delete(userId: string) {
    const supabase = getServerSupabaseClient()

    const { error } = await supabase.auth.admin.deleteUser(userId)
    if (error) throw error
  },

  /**
   * Obtener usuario por ID
   * 
   * @param userId ID del usuario
   * @returns Datos del usuario
   */
  async getById(userId: string) {
    const supabase = getServerSupabaseClient()

    const { data, error } = await supabase.auth.admin.getUserById(userId)
    if (error) throw error
    return data
  },

  /**
   * Listar todos los usuarios
   * 
   * @returns Array de usuarios
   */
  async list() {
    const supabase = getServerSupabaseClient()

    const { data, error } = await supabase.auth.admin.listUsers()
    if (error) throw error
    return data
  },
}

/**
 * Operaciones de base de datos (con Service Role)
 */
export const serverDB = {
  /**
   * Ejecutar una query con permisos elevados
   * 
   * @param table Nombre de la tabla
   * @param action Acción a realizar (select, insert, update, delete)
   * @returns Query builder de Supabase
   */
  table(table: string) {
    const supabase = getServerSupabaseClient()
    return supabase.from(table)
  },

  /**
   * RPC - Llamar funciones de base de datos
   * 
   * @param functionName Nombre de la función
   * @param params Parámetros de la función
   * @returns Resultado de la función
   */
  async rpc(functionName: string, params?: Record<string, any>) {
    const supabase = getServerSupabaseClient()

    const { data, error } = await supabase.rpc(functionName, params || {})
    if (error) throw error
    return data
  },
}

/**
 * Operaciones de almacenamiento (Storage)
 */
export const serverStorage = {
  /**
   * Obtener URL pública de un archivo
   * 
   * @param bucket Nombre del bucket
   * @param path Ruta del archivo
   * @returns URL pública del archivo
   */
  getPublicUrl(bucket: string, path: string) {
    const supabase = getServerSupabaseClient()
    const { data } = supabase.storage.from(bucket).getPublicUrl(path)
    return data.publicUrl
  },

  /**
   * Subir archivo
   * 
   * @param bucket Nombre del bucket
   * @param path Ruta del archivo
   * @param file Contenido del archivo
   * @param options Opciones adicionales
   * @returns Datos del archivo subido
   */
  async upload(
    bucket: string,
    path: string,
    file: File | Blob,
    options?: Record<string, any>
  ) {
    const supabase = getServerSupabaseClient()

    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(path, file, {
        cacheControl: '3600',
        upsert: false,
        ...options,
      })

    if (error) throw error
    return data
  },

  /**
   * Descargar archivo
   * 
   * @param bucket Nombre del bucket
   * @param path Ruta del archivo
   * @returns Contenido del archivo
   */
  async download(bucket: string, path: string) {
    const supabase = getServerSupabaseClient()

    const { data, error } = await supabase.storage.from(bucket).download(path)
    if (error) throw error
    return data
  },

  /**
   * Eliminar archivo
   * 
   * @param bucket Nombre del bucket
   * @param path Ruta del archivo
   */
  async delete(bucket: string, path: string) {
    const supabase = getServerSupabaseClient()

    const { error } = await supabase.storage.from(bucket).remove([path])
    if (error) throw error
  },
}

/**
 * Operaciones de autenticación (Admin)
 * 
 * Para funciones avanzadas de autenticación
 */
export const serverAuth = {
  /**
   * Obtener sesión del admin
   * 
   * @returns Sesión actual si existe
   */
  async getSession() {
    const supabase = getServerSupabaseClient()
    const {
      data: { session },
    } = await supabase.auth.getSession()
    return session
  },

  /**
   * Cerrar sesión
   */
  async signOut() {
    const supabase = getServerSupabaseClient()
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  },
}
