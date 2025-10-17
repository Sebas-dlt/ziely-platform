/**
 * Configuración de Supabase
 * Variables de entorno requeridas:
 * - NEXT_PUBLIC_SUPABASE_URL
 * - NEXT_PUBLIC_SUPABASE_ANON_KEY
 * - SUPABASE_SERVICE_ROLE_KEY (opcional, solo para servidor)
 */

export const SUPABASE_CONFIG = {
  url: import.meta.env.VITE_SUPABASE_URL || '',
  anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || '',
  serviceKey: import.meta.env.VITE_SUPABASE_SERVICE_ROLE_KEY || '',

  // Buckets de Storage
  buckets: {
    avatars: 'avatars',
    companyLogos: 'company-logos',
    projectFiles: 'project-files',
  },

  // Tablas de Base de Datos
  tables: {
    profiles: 'profiles',
    companies: 'companies',
    developers: 'developers',
    projects: 'projects',
    applications: 'applications',
    transactions: 'transactions',
  },

  // Roles permitidos
  roles: {
    ADMIN: 'admin',
    CLIENT: 'client',
    DEVELOPER: 'developer',
  },
} as const

// Validar que las variables de entorno estén configuradas
if (!SUPABASE_CONFIG.url || !SUPABASE_CONFIG.anonKey) {
  console.warn(
    'ℹ️ Supabase no está completamente configurado. ' +
      'Asegúrate de que las variables de entorno VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY estén definidas.'
  )
}

export type Role = (typeof SUPABASE_CONFIG.roles)[keyof typeof SUPABASE_CONFIG.roles]
export type Table = (typeof SUPABASE_CONFIG.tables)[keyof typeof SUPABASE_CONFIG.tables]
