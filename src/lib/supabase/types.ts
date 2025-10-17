/**
 * Database Types
 * 
 * Tipos generados desde el schema de Supabase
 * Estos tipos aseguran type-safety en las queries de la base de datos
 */

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          email: string
          full_name: string | null
          avatar_url: string | null
          role: 'admin' | 'client' | 'developer'
          metadata: Record<string, unknown> | null
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          role?: 'admin' | 'client' | 'developer'
          metadata?: Record<string, unknown> | null
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          role?: 'admin' | 'client' | 'developer'
          metadata?: Record<string, unknown> | null
        }
      }
      companies: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          name: string
          description: string | null
          logo_url: string | null
          owner_id: string
          website: string | null
          metadata: Record<string, unknown> | null
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          name: string
          description?: string | null
          logo_url?: string | null
          owner_id: string
          website?: string | null
          metadata?: Record<string, unknown> | null
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          name?: string
          description?: string | null
          logo_url?: string | null
          owner_id?: string
          website?: string | null
          metadata?: Record<string, unknown> | null
        }
      }
      developers: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          user_id: string
          bio: string | null
          skills: string[]
          portfolio_url: string | null
          hourly_rate: number | null
          rating: number | null
          metadata: Record<string, unknown> | null
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          user_id: string
          bio?: string | null
          skills?: string[]
          portfolio_url?: string | null
          hourly_rate?: number | null
          rating?: number | null
          metadata?: Record<string, unknown> | null
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          user_id?: string
          bio?: string | null
          skills?: string[]
          portfolio_url?: string | null
          hourly_rate?: number | null
          rating?: number | null
          metadata?: Record<string, unknown> | null
        }
      }
      projects: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          company_id: string
          title: string
          description: string
          budget: number
          status: 'open' | 'in_progress' | 'completed' | 'closed'
          deadline: string | null
          metadata: Record<string, unknown> | null
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          company_id: string
          title: string
          description: string
          budget: number
          status?: 'open' | 'in_progress' | 'completed' | 'closed'
          deadline?: string | null
          metadata?: Record<string, unknown> | null
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          company_id?: string
          title?: string
          description?: string
          budget?: number
          status?: 'open' | 'in_progress' | 'completed' | 'closed'
          deadline?: string | null
          metadata?: Record<string, unknown> | null
        }
      }
    }
    Views: Record<string, unknown>
    Functions: Record<string, unknown>
    Enums: {
      user_role: 'admin' | 'client' | 'developer'
      project_status: 'open' | 'in_progress' | 'completed' | 'closed'
    }
  }
}
