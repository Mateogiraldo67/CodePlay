import type { Database } from './database.types'

export type UserRole = 'student' | 'admin'

export type ProfileRow = Database['public']['Tables']['profiles']['Row']

export interface UserProfile {
  id: string
  username: string
  fullName: string | null
  avatarId: string
  xp: number
  streak: number
  createdAt: string
}

export interface Avatar {
  id: string
  name: string
  imageUrl: string
  unlockXp: number
}

export function profileRowToUserProfile(row: ProfileRow): UserProfile {
  return {
    id: row.id,
    username: row.username,
    fullName: row.full_name,
    avatarId: row.avatar_id,
    xp: row.xp,
    streak: row.streak,
    createdAt: row.created_at,
  }
}
