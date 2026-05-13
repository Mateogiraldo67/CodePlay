import type { Database } from './database.types'

export type LevelDifficulty = Database['public']['Enums']['level_difficulty']

export type WorldRow = Database['public']['Tables']['worlds']['Row']
export type LevelRow = Database['public']['Tables']['levels']['Row']

export type WorldStatus = 'locked' | 'in-progress' | 'completed'

export interface World {
  id: string
  slug: string
  name: string
  description: string
  orderIndex: number
  iconUrl: string | null
  isPublished: boolean
}

export interface Level {
  id: string
  worldId: string
  title: string
  description: string
  orderIndex: number
  xpReward: number
  difficulty: LevelDifficulty
  isPublished: boolean
}

export function worldRowToWorld(row: WorldRow): World {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    orderIndex: row.order_index,
    iconUrl: row.icon_url,
    isPublished: row.is_published,
  }
}

export function levelRowToLevel(row: LevelRow): Level {
  return {
    id: row.id,
    worldId: row.world_id,
    title: row.title,
    description: row.description,
    orderIndex: row.order_index,
    xpReward: row.xp_reward,
    difficulty: row.difficulty,
    isPublished: row.is_published,
  }
}
