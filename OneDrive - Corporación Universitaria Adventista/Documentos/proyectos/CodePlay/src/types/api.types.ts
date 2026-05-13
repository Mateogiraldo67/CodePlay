import type { PostgrestError } from '@supabase/supabase-js'

export interface SupabaseResponse<T> {
  data: T | null
  error: PostgrestError | null
}

export interface SupabaseListResponse<T> {
  data: T[]
  error: PostgrestError | null
}

export class ServiceError extends Error {
  readonly code: string

  constructor(code: string, message: string) {
    super(message)
    this.name = 'ServiceError'
    this.code = code
  }
}
