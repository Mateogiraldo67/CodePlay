import type { UserProfile } from '../../../types/user.types'
import { XPBar } from '../../ui/XPBar'
import { StreakBadge } from '../../ui/StreakBadge'
import { AVATARS } from '../../../constants/avatars'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

interface SidebarPlayerCardProps {
  profile: UserProfile
}

const FALLBACK_AVATAR = '/avatars/colibri.png'

// Datos de progreso simulados
const USER_STATS = {
  levelsCompleted: 23,
  worldsExplored: 3,
  achievementsEarned: 11,
  currentRank: 3,
  joinDate: 'Hace 45 días',
}

const TOP_BADGES = [
  { emoji: '🥇', label: 'Elite' },
  { emoji: '🌍', label: 'Explorer' },
  { emoji: '💎', label: 'Master' },
]

export function SidebarPlayerCard({ profile }: SidebarPlayerCardProps) {
  const avatar = AVATARS.find((a) => a.id === profile.avatarId)
  const avatarUrl = avatar?.imageUrl ?? FALLBACK_AVATAR
  const navigate = useNavigate()

  return (
    <div className="space-y-4">
      {/* CARD PRINCIPAL */}
      <motion.div 
        whileHover={{ scale: 1.02 }}
        className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#F5C518]/20 to-[#CE1126]/10 border-2 border-[#F5C518]/40 p-6 shadow-lg shadow-[#F5C518]/10"
      >
        {/* Background glow */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-white/5 transition-opacity pointer-events-none" />
        
        <div className="relative space-y-4">
          {/* Avatar y nombre */}
          <div className="flex flex-col items-center gap-3">
            <motion.img
              whileHover={{ scale: 1.1 }}
              src={avatarUrl}
              alt={avatar?.name ?? 'Avatar'}
              className="w-20 h-20 rounded-full border-3 border-[#F5C518] object-contain bg-[#0D1B2A] cursor-pointer"
            />
            <div className="text-center">
              <p className="font-black text-white text-lg leading-tight">{profile.username}</p>
              {profile.fullName && (
                <p className="text-white/60 text-xs mt-1">{profile.fullName}</p>
              )}
              <p className="text-[#F5C518] text-xs font-bold mt-2 uppercase tracking-wider">#{USER_STATS.currentRank} en Ranking</p>
            </div>
          </div>

          {/* XP y Racha */}
          <div className="space-y-3">
            <XPBar xp={profile.xp} />
            <StreakBadge streak={profile.streak} />
          </div>

          {/* Top Badges */}
          <div className="flex gap-2 justify-center">
            {TOP_BADGES.map((badge) => (
              <motion.div
                key={badge.label}
                whileHover={{ scale: 1.2 }}
                className="text-2xl cursor-help"
                title={badge.label}
              >
                {badge.emoji}
              </motion.div>
            ))}
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center hover:bg-white/10 transition-colors">
              <p className="text-2xl font-black text-[#F5C518]">{USER_STATS.levelsCompleted}</p>
              <p className="text-xs text-white/60 font-semibold mt-1">Niveles</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center hover:bg-white/10 transition-colors">
              <p className="text-2xl font-black text-[#CE1126]">{USER_STATS.worldsExplored}</p>
              <p className="text-xs text-white/60 font-semibold mt-1">Mundos</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center hover:bg-white/10 transition-colors">
              <p className="text-2xl font-black text-[#003087]">{USER_STATS.achievementsEarned}</p>
              <p className="text-xs text-white/60 font-semibold mt-1">Logros</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-center hover:bg-white/10 transition-colors">
              <p className="text-sm font-black text-white">{USER_STATS.joinDate}</p>
              <p className="text-xs text-white/60 font-semibold mt-1">Miembro</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ACCIONES */}
      <div className="grid grid-cols-2 gap-2">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/dashboard/profile')}
          className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#F5C518]/20 hover:bg-[#F5C518]/30 border border-[#F5C518]/40 text-[#F5C518] font-bold text-sm transition-colors"
        >
          <span>⚙️</span>
          <span className="hidden xs:inline">Editar</span>
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#CE1126]/20 hover:bg-[#CE1126]/30 border border-[#CE1126]/40 text-[#CE1126] font-bold text-sm transition-colors"
        >
          <span>📊</span>
          <span className="hidden xs:inline">Stats</span>
        </motion.button>
      </div>

      {/* QUICK INFO */}
      <div className="text-center text-xs text-white/50 space-y-1">
        <p>🎮 Sigue completando retos para desbloquear más!</p>
        <p>⭐ Próximo logro: Maestro del Código</p>
      </div>
    </div>
  )
}
