import { motion } from "framer-motion"

const STATS = [
  { value: "5+", label: "Mundos inspirados en Colombia", icon: "🎭" },
  { value: "50+", label: "Niveles de reto para aprender", icon: "🎆" },
  { value: "∞", label: "Ganas de programar", icon: "❤️" },
] as const

export function StatsSection() {
  return (
    <section className="w-full bg-gradient-to-r from-[#003087]/30 via-[#0D1B2A] to-[#CE1126]/20 border-y border-white/10 relative overflow-hidden py-28 px-6">
      {/* Background decorations */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#F5C518]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#003087]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Centered Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <div className="w-full flex flex-col sm:flex-row justify-center gap-12 flex-wrap">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="flex flex-col items-center text-center p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all min-w-xs flex-1 max-w-xs"
            >
              <span className="text-6xl mb-4">{stat.icon}</span>
              <span className="text-6xl font-black text-[#F5C518] drop-shadow-lg mb-3">{stat.value}</span>
              <span className="text-white/70 text-base font-medium leading-relaxed">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
