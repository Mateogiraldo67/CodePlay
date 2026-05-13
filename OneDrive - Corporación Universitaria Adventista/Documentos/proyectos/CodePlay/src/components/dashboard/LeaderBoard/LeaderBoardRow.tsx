import type { LeaderboardEntry } from '../../../types/progress.types'
import { AVATARS } from '../../../constants/avatars'
import { motion } from 'framer-motion'

interface LeaderBoardRowProps {
  entry: LeaderboardEntry
  isCurrentUser: boolean
}

const RANK_MEDALS: Record<number, string> = { 1: '🥇', 2: '🥈', 3: '🥉' }

const getRankColor = (rank: number): string => {
  if (rank <= 10) return 'from-[#F5C518]/20 to-[#F5C518]/5 border-[#F5C518]/30'
  if (rank <= 25) return 'from-[#CE1126]/20 to-[#CE1126]/5 border-[#CE1126]/30'
  return 'from-white/10 to-white/5 border-white/20'
}

const getTierLabel = (rank: number): string => {
  if (rank <= 10) return 'ELITE'
  if (rank <= 25) return 'AVANZADO'
  return 'NOVATO'
}

export function LeaderBoardRow({ entry, isCurrentUser }: LeaderBoardRowProps) {
  const avatar = AVATARS.find((a) => a.id === entry.avatarId)
  const medal = RANK_MEDALS[entry.rank]
  const rankColor = getRankColor(entry.rank)
  const tierLabel = getTierLabel(entry.rank)

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className={`group relative overflow-hidden rounded-xl border-2 transition-all hover:shadow-lg hover:shadow-white/10 hover:scale-105
        ${isCurrentUser 
          ? 'bg-gradient-to-r from-[#F5C518]/20 to-[#F5C518]/5 border-[#F5C518]/50 shadow-lg shadow-[#F5C518]/10' 
          : `bg-gradient-to-r ${rankColor} border`
        }`}
    >
      {/* Background glow on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-white/5 transition-opacity pointer-events-none" />

      <div className="relative flex items-center gap-4 px-4 py-4">
        {/* Rank Number/Medal */}
        <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center border border-white/20 group-hover:bg-white/20 transition-colors">
          {medal ? (
            <span className="text-2xl">{medal}</span>
          ) : (
            <span className="text-lg font-black text-white/70">#{entry.rank}</span>
          )}
        </div>

        {/* Avatar */}
        <div className="flex-shrink-0 relative">
          <img
            src={avatar?.imageUrl ?? '/avatars/colibri.png'}
            alt={avatar?.name ?? 'Avatar'}
            className="w-12 h-12 rounded-full object-contain bg-[#0D1B2A] border-2 border-white/20 group-hover:border-white/40 transition-colors"
          />
          {isCurrentUser && (
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#F5C518] rounded-full flex items-center justify-center text-xs font-black text-[#0D1B2A] border border-white/30">
              ✓
            </div>
          )}
        </div>

        {/* User Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2">
            <p className={`text-sm font-black truncate ${isCurrentUser ? 'text-[#F5C518]' : 'text-white'}`}>
              {entry.username}
            </p>
            <span className={`text-xs font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
              entry.rank <= 10 ? 'bg-[#F5C518]/30 text-[#F5C518]' :
              entry.rank <= 25 ? 'bg-[#CE1126]/30 text-[#CE1126]' :
              'bg-white/10 text-white/60'
            }`}>
              {tierLabel}
            </span>
          </div>
          {isCurrentUser && <p className="text-xs text-white/40 mt-1">Tu posición</p>}
        </div>

        {/* XP */}
        <div className="flex-shrink-0 text-right">
          <p className="text-lg font-black text-[#F5C518]">{entry.weeklyXp.toLocaleString()}</p>
          <p className="text-xs text-white/50 uppercase tracking-wider">XP</p>
        </div>
      </div>
    </motion.div>
  )
}
