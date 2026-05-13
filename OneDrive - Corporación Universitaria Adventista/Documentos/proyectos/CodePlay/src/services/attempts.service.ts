import { supabase } from '../lib/supabase'
import type { SupabaseResponse } from '../types/api.types'
import type { LevelAttempt } from '../types/progress.types'
import { levelAttemptRowToLevelAttempt } from '../types/progress.types'
import type { Database } from '../types/database.types'

type AttemptInsert = Database['public']['Tables']['level_attempts']['Insert']

export async function createAttempt(
  payload: AttemptInsert
): Promise<SupabaseResponse<LevelAttempt>> {
  const { data, error } = await supabase
    .from('level_attempts')
    .insert(payload)
    .select()
    .single()

  return { data: data ? levelAttemptRowToLevelAttempt(data) : null, error }
}
