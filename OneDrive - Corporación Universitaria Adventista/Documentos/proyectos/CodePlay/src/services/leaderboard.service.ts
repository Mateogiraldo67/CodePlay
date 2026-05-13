import { supabase } from '../lib/supabase'
import type { SupabaseListResponse } from '../types/api.types'
import type { LeaderboardEntry } from '../types/progress.types'
import type { Database } from '../types/database.types'

type LeaderboardRow = Database['public']['Views']['leaderboard_weekly']['Row']

export async function getWeeklyLeaderboard(): Promise<SupabaseListResponse<LeaderboardEntry>> {
  const { data, error } = await supabase
    .from('leaderboard_weekly')
    .select('*')
    .order('rank')
    .limit(20)

  const rows = (data ?? []) as LeaderboardRow[]

  const entries: LeaderboardEntry[] = rows.map((row) => ({
    userId: row.user_id,
    username: row.username,
    avatarId: row.avatar_id,
    weeklyXp: row.weekly_xp,
    rank: row.rank,
  }))

  return { data: entries, error }
}
