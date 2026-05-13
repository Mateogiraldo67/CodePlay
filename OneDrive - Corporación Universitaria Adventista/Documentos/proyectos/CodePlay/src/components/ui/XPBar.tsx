import { motion } from 'framer-motion'

const XP_PER_LEVEL = 500

interface XPBarProps {
  xp: number
}

export function XPBar({ xp }: XPBarProps) {
  const currentLevel = Math.floor(xp / XP_PER_LEVEL) + 1
  const xpInCurrentLevel = xp % XP_PER_LEVEL
  const progressPercent = (xpInCurrentLevel / XP_PER_LEVEL) * 100

  return (
    <div className="flex flex-col gap-1 w-full">
      <div className="flex justify-between text-xs font-semibold text-white/70">
        <span>Nivel {currentLevel}</span>
        <span>{xpInCurrentLevel} / {XP_PER_LEVEL} XP</span>
      </div>
      <div className="h-3 w-full rounded-full bg-white/10 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[#F5C518] to-yellow-300"
          initial={{ width: 0 }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
