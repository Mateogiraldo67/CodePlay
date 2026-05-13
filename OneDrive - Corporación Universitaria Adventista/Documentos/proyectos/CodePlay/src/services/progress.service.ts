import { supabase } from '../lib/supabase'
import type { SupabaseListResponse, SupabaseResponse } from '../types/api.types'
import type { UserProgress } from '../types/progress.types'
import { userProgressRowToUserProgress } from '../types/progress.types'
import type { Database } from '../types/database.types'

type ProgressUpsert = Database['public']['Tables']['user_progress']['Insert']

export async function getMyProgress(userId: string): Promise<SupabaseListResponse<UserProgress>> {
  const { data, error } = await supabase
    .from('user_progress')
    .select('*')
    .eq('user_id', userId)

  return { data: (data ?? []).map(userProgressRowToUserProgress), error }
}

export async function upsertProgress(
  payload: ProgressUpsert
): Promise<SupabaseResponse<UserProgress>> {
  const { data, error } = await supabase
    .from('user_progress')
    .upsert(payload, { onConflict: 'user_id,level_id' })
    .select()
    .single()

  return { data: data ? userProgressRowToUserProgress(data) : null, error }
}
