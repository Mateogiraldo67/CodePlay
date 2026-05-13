import type { WorldStatus } from '../../../types/world.types'
import type { WorldMeta } from '../../../constants/worlds'
import { WORLD_META_FALLBACK } from '../../../constants/worlds'

const STATUS_LABELS: Record<WorldStatus, string> = {
  locked: 'Bloqueado',
  'in-progress': 'En progreso',
  completed: 'Completado',
}

const STATUS_COLORS: Record<WorldStatus, string> = {
  locked: 'text-white/40',
  'in-progress': 'text-[#F5C518]',
  completed: 'text-green-400',
}

export function resolveWorldMeta(slug: string, allMeta: Record<string, WorldMeta>): WorldMeta {
  return allMeta[slug] ?? WORLD_META_FALLBACK
}

export function getStatusLabel(status: WorldStatus): string {
  return STATUS_LABELS[status]
}

export function getStatusColor(status: WorldStatus): string {
  return STATUS_COLORS[status]
}
