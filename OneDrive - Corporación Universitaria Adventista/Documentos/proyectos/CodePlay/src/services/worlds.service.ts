import { supabase } from '../lib/supabase'
import type { SupabaseListResponse } from '../types/api.types'
import type { World, Level } from '../types/world.types'
import { worldRowToWorld, levelRowToLevel } from '../types/world.types'

export async function getWorlds(): Promise<SupabaseListResponse<World>> {
  const { data, error } = await supabase
    .from('worlds')
    .select('*')
    .eq('is_published', true)
    .order('order_index')

  return { data: (data ?? []).map(worldRowToWorld), error }
}

export async function getLevelsByWorld(worldId: string): Promise<SupabaseListResponse<Level>> {
  const { data, error } = await supabase
    .from('levels')
    .select('*')
    .eq('world_id', worldId)
    .eq('is_published', true)
    .order('order_index')

  return { data: (data ?? []).map(levelRowToLevel), error }
}
