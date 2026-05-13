import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import type { World, WorldStatus } from '../../../types/world.types'
import { WORLDS_META } from '../../../constants/worlds'
import {
  resolveWorldMeta,
  getStatusLabel,
  getStatusColor,
} from './WorldCard.helpers'

interface WorldCardProps {
  world: World
  status: WorldStatus
  completedLevels: number
  totalLevels: number
}

export function WorldCard({ world, status, completedLevels, totalLevels }: WorldCardProps) {
  const navigate = useNavigate()
  const meta = resolveWorldMeta(world.slug, WORLDS_META)
  const isLocked = status === 'locked'
  const progressPercent = totalLevels > 0 ? (completedLevels / totalLevels) * 100 : 0

  function handleClick() {
    if (!isLocked) navigate(`/dashboard/worlds/${world.slug}`)
  }

  return (
    <motion.div
      whileHover={!isLocked ? { scale: 1.03, y: -4 } : undefined}
      whileTap={!isLocked ? { scale: 0.98 } : undefined}
      onClick={handleClick}
      className={`
        relative flex flex-col gap-3 p-5 rounded-2xl border overflow-hidden transition-all
        ${isLocked ? 'opacity-50 cursor-not-allowed border-white/10 bg-white/5' : 'cursor-pointer border-white/20 bg-white/5 hover:border-[#F5C518]/40'}
      `}
    >
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{ background: `linear-gradient(135deg, ${meta.primaryColor}, transparent)` }}
      />

      <div className="flex items-center justify-between relative">
        <span className="text-4xl">{meta.emoji}</span>
        <span className={`text-xs font-bold uppercase tracking-wide ${getStatusColor(status)}`}>
          {isLocked ? '🔒 ' : ''}{getStatusLabel(status)}
        </span>
      </div>

      <div className="relative">
        <p className="text-xs text-white/50 font-medium uppercase tracking-widest">{meta.region}</p>
        <h3 className="text-lg font-black text-white leading-tight">{world.name}</h3>
        <p className="text-sm text-white/60 mt-1 line-clamp-2">{world.description}</p>
      </div>

      <div className="relative flex flex-col gap-1">
        <div className="flex justify-between text-xs text-white/50">
          <span>{completedLevels}/{totalLevels} niveles</span>
          <span>{Math.round(progressPercent)}%</span>
        </div>
        <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: meta.primaryColor }}
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        </div>
      </div>
    </motion.div>
  )
}
