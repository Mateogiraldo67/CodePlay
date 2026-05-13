import type { Database } from './database.types'

export type ProgressStatus = Database['public']['Enums']['progress_status']

export type UserProgressRow = Database['public']['Tables']['user_progress']['Row']
export type LevelAttemptRow = Database['public']['Tables']['level_attempts']['Row']

export interface UserProgress {
  id: string
  userId: string
  levelId: string
  status: ProgressStatus
  stars: number
  completedAt: string | null
}

export interface LevelAttempt {
  id: string
  userId: string
  levelId: string
  codeSubmitted: string
  passed: boolean
  xpEarned: number
  attemptedAt: string
}

export interface LeaderboardEntry {
  userId: string
  username: string
  avatarId: string
  weeklyXp: number
  rank: number
}

export function userProgressRowToUserProgress(row: UserProgressRow): UserProgress {
  return {
    id: row.id,
    userId: row.user_id,
    levelId: row.level_id,
    status: row.status,
    stars: row.stars,
    completedAt: row.completed_at,
  }
}

export function levelAttemptRowToLevelAttempt(row: LevelAttemptRow): LevelAttempt {
  return {
    id: row.id,
    userId: row.user_id,
    levelId: row.level_id,
    codeSubmitted: row.code_submitted,
    passed: row.passed,
    xpEarned: row.xp_earned,
    attemptedAt: row.attempted_at,
  }
}
