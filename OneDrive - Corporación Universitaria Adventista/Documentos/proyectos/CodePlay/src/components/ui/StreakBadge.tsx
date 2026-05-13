import { motion } from 'framer-motion'

interface StreakBadgeProps {
  streak: number
}

export function StreakBadge({ streak }: StreakBadgeProps) {
  const isActive = streak > 0

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`
        flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-bold
        ${isActive ? 'bg-orange-500/20 text-orange-400 border border-orange-500/40' : 'bg-white/10 text-white/40 border border-white/10'}
      `}
    >
      <span className="text-base">🔥</span>
      <span>{streak} {streak === 1 ? 'día' : 'días'}</span>
    </motion.div>
  )
}
