import type { Database } from '../../../types/database.types'

type AchievementRow = Database['public']['Tables']['achievements']['Row']

const BADGE_META: Record<string, { emoji: string; label: string; description: string; color: string; rarity: string }> = {
  primer_nivel: { 
    emoji: '⭐', 
    label: 'Primer Paso', 
    description: 'Completaste tu primer nivel y entraste a la aventura',
    color: 'from-blue-500/20 to-blue-600/10',
    rarity: 'Común'
  },
  racha_7: { 
    emoji: '🔥', 
    label: 'Racha de Fuego', 
    description: 'Jugaste 7 días seguidos sin perder la motivación',
    color: 'from-orange-500/20 to-red-600/10',
    rarity: 'Raro'
  },
  mundo_completado: { 
    emoji: '🌍', 
    label: 'Explorador Colombiano', 
    description: 'Completaste un mundo entero explorando Colombia',
    color: 'from-green-500/20 to-emerald-600/10',
    rarity: 'Raro'
  },
  velocista: { 
    emoji: '⚡', 
    label: 'Velocista del Código', 
    description: 'Completaste un nivel en menos de 2 minutos de forma perfecta',
    color: 'from-yellow-500/20 to-amber-600/10',
    rarity: 'Épico'
  },
  coleccionista: {
    emoji: '📚',
    label: 'Coleccionista de Sabiduría',
    description: 'Desbloqueaste 5 logros diferentes en tu aventura',
    color: 'from-purple-500/20 to-purple-600/10',
    rarity: 'Raro'
  },
  maestro_python: {
    emoji: '🐍',
    label: 'Maestro de Python',
    description: 'Dominaste 50 niveles de programación en Python',
    color: 'from-indigo-500/20 to-indigo-600/10',
    rarity: 'Legendario'
  },
  explorer_amazonas: {
    emoji: '🌿',
    label: 'Explorador de la Amazonía',
    description: 'Completaste todos los retos del mundo Amazonía',
    color: 'from-lime-500/20 to-green-600/10',
    rarity: 'Épico'
  },
  perfeccionista: {
    emoji: '💎',
    label: 'Perfeccionista Digital',
    description: 'Consiguió 3 estrellas en 10 niveles consecutivos',
    color: 'from-cyan-500/20 to-blue-600/10',
    rarity: 'Épico'
  },
  constructor_xp: {
    emoji: '🏗️',
    label: 'Constructor de XP',
    description: 'Acumulaste 1000 puntos de experiencia en una semana',
    color: 'from-red-500/20 to-pink-600/10',
    rarity: 'Raro'
  },
  bug_hunter: {
    emoji: '🐛',
    label: 'Cazador de Bugs',
    description: 'Encontraste y reportaste 5 errores en niveles de prueba',
    color: 'from-rose-500/20 to-red-600/10',
    rarity: 'Raro'
  },
  comunidad_solidaria: {
    emoji: '🤝',
    label: 'Solidario de la Comunidad',
    description: 'Ayudaste a 3 estudiantes a completar sus retos',
    color: 'from-fuchsia-500/20 to-pink-600/10',
    rarity: 'Común'
  },
}

const FALLBACK_BADGE = { 
  emoji: '🏅', 
  label: 'Logro Secreto', 
  description: 'Un logro misterioso por descubrir',
  color: 'from-gray-500/20 to-gray-600/10',
  rarity: 'Común'
}

interface AchievementItemProps {
  achievement: AchievementRow
}

export function AchievementItem({ achievement }: AchievementItemProps) {
  const meta = BADGE_META[achievement.badge_slug] ?? FALLBACK_BADGE
  const earnedDate = new Date(achievement.earned_at).toLocaleDateString('es-CO', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  })

  const rarityColor = {
    'Común': 'text-white/60',
    'Raro': 'text-blue-400',
    'Épico': 'text-purple-400',
    'Legendario': 'text-yellow-400'
  }[meta.rarity] || 'text-white/60'

  return (
    <div className={`group relative overflow-hidden rounded-2xl p-5 border border-white/20 bg-gradient-to-br ${meta.color} hover:border-white/40 transition-all cursor-pointer hover:shadow-lg hover:shadow-white/10 transform hover:scale-105`}>
      {/* Background glow effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-white/5 transition-opacity pointer-events-none" />
      
      <div className="relative flex items-start gap-4">
        {/* Emoji Badge */}
        <div className="flex-shrink-0 text-5xl filter drop-shadow-lg group-hover:scale-110 transition-transform">
          {meta.emoji}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2 mb-1">
            <p className="text-lg font-black text-white">{meta.label}</p>
            <span className={`text-xs font-bold uppercase tracking-wider ${rarityColor}`}>
              {meta.rarity}
            </span>
          </div>
          <p className="text-sm text-white/70 leading-relaxed mb-3">{meta.description}</p>
          <p className="text-xs text-white/40">Desbloqueado: {earnedDate}</p>
        </div>
      </div>
    </div>
  )
}
