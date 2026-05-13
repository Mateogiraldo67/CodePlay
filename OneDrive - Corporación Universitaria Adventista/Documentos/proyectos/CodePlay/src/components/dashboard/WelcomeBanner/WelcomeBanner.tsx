import { motion } from 'framer-motion'
import type { UserProfile } from '../../../types/user.types'
import { buildWelcomeTitle } from './WelcomeBanner.helpers'

interface WelcomeBannerProps {
  profile: UserProfile
}

export function WelcomeBanner({ profile }: WelcomeBannerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#003087] to-[#0D1B2A] border border-[#F5C518]/20 p-6"
    >
      <div className="absolute right-6 top-1/2 -translate-y-1/2 text-7xl opacity-10 pointer-events-none select-none">
        🐦
      </div>
      <h1 className="text-2xl font-black text-white">{buildWelcomeTitle(profile)}</h1>
      <p className="text-white/60 text-sm mt-1">
        Tienes <span className="text-[#F5C518] font-bold">{profile.xp.toLocaleString()} XP</span> acumulados.
        {profile.streak > 0 && (
          <> Llevas <span className="text-orange-400 font-bold">{profile.streak} días</span> de racha. ¡No la pierdas!</>
        )}
      </p>
    </motion.div>
  )
}
