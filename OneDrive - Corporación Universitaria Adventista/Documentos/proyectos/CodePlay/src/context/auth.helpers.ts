import type { Session } from '@supabase/supabase-js'

export function sessionIsAuthenticated(session: Session | null): boolean {
  return session !== null && new Date(session.expires_at ?? 0) > new Date()
}
