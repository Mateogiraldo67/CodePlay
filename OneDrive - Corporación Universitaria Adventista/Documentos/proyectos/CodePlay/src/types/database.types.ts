// Este archivo es generado por Supabase CLI. No editar manualmente.
// Ejecutar: npx supabase gen types typescript --project-id TU_REF > src/types/database.types.ts

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          username: string
          full_name: string | null
          avatar_id: string
          xp: number
          streak: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          username: string
          full_name?: string | null
          avatar_id?: string
          xp?: number
          streak?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          username?: string
          full_name?: string | null
          avatar_id?: string
          xp?: number
          streak?: number
          updated_at?: string
        }
        Relationships: []
      }
      worlds: {
        Row: {
          id: string
          slug: string
          name: string
          description: string
          order_index: number
          icon_url: string | null
          is_published: boolean
        }
        Insert: {
          id?: string
          slug: string
          name: string
          description: string
          order_index: number
          icon_url?: string | null
          is_published?: boolean
        }
        Update: {
          slug?: string
          name?: string
          description?: string
          order_index?: number
          icon_url?: string | null
          is_published?: boolean
        }
        Relationships: []
      }
      levels: {
        Row: {
          id: string
          world_id: string
          title: string
          description: string
          order_index: number
          xp_reward: number
          difficulty: 'beginner' | 'intermediate' | 'advanced'
          is_published: boolean
        }
        Insert: {
          id?: string
          world_id: string
          title: string
          description: string
          order_index: number
          xp_reward?: number
          difficulty?: 'beginner' | 'intermediate' | 'advanced'
          is_published?: boolean
        }
        Update: {
          world_id?: string
          title?: string
          description?: string
          order_index?: number
          xp_reward?: number
          difficulty?: 'beginner' | 'intermediate' | 'advanced'
          is_published?: boolean
        }
        Relationships: []
      }
      user_progress: {
        Row: {
          id: string
          user_id: string
          level_id: string
          status: 'locked' | 'available' | 'completed'
          stars: number
          completed_at: string | null
        }
        Insert: {
          id?: string
          user_id: string
          level_id: string
          status?: 'locked' | 'available' | 'completed'
          stars?: number
          completed_at?: string | null
        }
        Update: {
          status?: 'locked' | 'available' | 'completed'
          stars?: number
          completed_at?: string | null
        }
        Relationships: []
      }
      level_attempts: {
        Row: {
          id: string
          user_id: string
          level_id: string
          code_submitted: string
          passed: boolean
          xp_earned: number
          attempted_at: string
        }
        Insert: {
          id?: string
          user_id: string
          level_id: string
          code_submitted: string
          passed: boolean
          xp_earned?: number
          attempted_at?: string
        }
        Update: {
          id?: string
        }
        Relationships: []
      }
      achievements: {
        Row: {
          id: string
          user_id: string
          badge_slug: string
          earned_at: string
        }
        Insert: {
          id?: string
          user_id: string
          badge_slug: string
          earned_at?: string
        }
        Update: {
          id?: string
        }
        Relationships: []
      }
    }
    Views: {
      leaderboard_weekly: {
        Row: {
          user_id: string
          username: string
          avatar_id: string
          weekly_xp: number
          rank: number
        }
        Relationships: []
      }
    }
    Functions: Record<string, never>
    Enums: {
      level_difficulty: 'beginner' | 'intermediate' | 'advanced'
      progress_status: 'locked' | 'available' | 'completed'
    }
    CompositeTypes: Record<string, never>
  }
}
