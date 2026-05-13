import { motion } from 'framer-motion'
import { AVATARS } from '../../constants/avatars'
import type { Avatar } from '../../types/user.types'

interface AvatarPickerProps {
  selectedId: string
  userXp: number
  onChange: (avatarId: string) => void
}

export function AvatarPicker({ selectedId, userXp, onChange }: AvatarPickerProps) {
  function isUnlocked(avatar: Avatar): boolean {
    return userXp >= avatar.unlockXp
  }

  return (
    <div className="grid grid-cols-5 gap-3">
      {AVATARS.map((avatar) => {
        const unlocked = isUnlocked(avatar)
        const isSelected = avatar.id === selectedId

        return (
          <motion.button
            key={avatar.id}
            whileHover={unlocked ? { scale: 1.08 } : undefined}
            whileTap={unlocked ? { scale: 0.95 } : undefined}
            onClick={() => unlocked && onChange(avatar.id)}
            disabled={!unlocked}
            title={unlocked ? avatar.name : `Requiere ${avatar.unlockXp} XP`}
            className={`
              relative flex flex-col items-center gap-1 p-2 rounded-xl border-2 transition-all
              ${isSelected ? 'border-[#F5C518] bg-[#F5C518]/10' : 'border-white/10 bg-white/5'}
              ${!unlocked ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer hover:border-[#F5C518]/60'}
            `}
          >
            <img
              src={avatar.imageUrl}
              alt={avatar.name}
              className="w-12 h-12 object-contain"
            />
            <span className="text-xs text-white/70 text-center leading-tight">{avatar.name}</span>
            {!unlocked && (
              <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white/60 bg-black/30 rounded-xl">
                🔒
              </span>
            )}
          </motion.button>
        )
      })}
    </div>
  )
}
