import type { Database } from '../../../types/database.types'
import { AchievementItem } from './AchievementItem'

type AchievementRow = Database['public']['Tables']['achievements']['Row']

const MOCK_ACHIEVEMENTS: AchievementRow[] = [
  { id: '1', user_id: 'dev-user', badge_slug: 'primer_nivel', earned_at: '2026-05-01T10:00:00Z' },
  { id: '2', user_id: 'dev-user', badge_slug: 'racha_7',      earned_at: '2026-05-05T10:00:00Z' },
  { id: '3', user_id: 'dev-user', badge_slug: 'mundo_completado', earned_at: '2026-05-10T10:00:00Z' },
  { id: '4', user_id: 'dev-user', badge_slug: 'velocista',    earned_at: '2026-05-12T10:00:00Z' },
  { id: '5', user_id: 'dev-user', badge_slug: 'coleccionista', earned_at: '2026-05-08T15:30:00Z' },
  { id: '6', user_id: 'dev-user', badge_slug: 'maestro_python', earned_at: '2026-05-11T09:00:00Z' },
  { id: '7', user_id: 'dev-user', badge_slug: 'explorer_amazonas', earned_at: '2026-05-06T14:20:00Z' },
  { id: '8', user_id: 'dev-user', badge_slug: 'perfeccionista', earned_at: '2026-05-09T11:45:00Z' },
  { id: '9', user_id: 'dev-user', badge_slug: 'constructor_xp', earned_at: '2026-05-07T16:10:00Z' },
  { id: '10', user_id: 'dev-user', badge_slug: 'bug_hunter', earned_at: '2026-05-04T13:25:00Z' },
  { id: '11', user_id: 'dev-user', badge_slug: 'comunidad_solidaria', earned_at: '2026-05-03T10:55:00Z' },
]

export function AchievementList() {
  const achievements = MOCK_ACHIEVEMENTS

  if (achievements.length === 0)
    return <p className="text-white/40 text-sm">Aún no tienes logros. ¡Comienza a jugar!</p>

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full">
      {achievements.map((a) => (
        <AchievementItem key={a.id} achievement={a} />
      ))}
    </div>
  )
}
