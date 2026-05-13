import { supabase } from '../lib/supabase'
import type { SupabaseResponse } from '../types/api.types'
import type { UserProfile } from '../types/user.types'
import { profileRowToUserProfile } from '../types/user.types'

export async function getProfile(userId: string): Promise<SupabaseResponse<UserProfile>> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()

  return { data: data ? profileRowToUserProfile(data) : null, error }
}

export async function updateProfile(
  userId: string,
  updates: { username?: string; full_name?: string; avatar_id?: string }
): Promise<SupabaseResponse<UserProfile>> {
  const { data, error } = await supabase
    .from('profiles')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', userId)
    .select()
    .single()

  return { data: data ? profileRowToUserProfile(data) : null, error }
}
