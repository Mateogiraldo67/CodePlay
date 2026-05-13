import { motion } from "framer-motion"

const STEPS = [
  {
    step: 1,
    emoji: "🎨",
    title: "Crea tu héroe",
    description: "Personaliza tu avatar, elige tu nombre y comienza tu aventura en CodePlay.",
  },
  {
    step: 2,
    emoji: "🗺️",
    title: "Explora mundos",
    description: "Cada mundo está inspirado en una región colombiana con su propia historia.",
  },
  {
    step: 3,
    emoji: "💻",
    title: "Resuelve retos",
    description: "Escribe código Python real para superar cada nivel y demostrar tu skill.",
  },
  {
    step: 4,
    emoji: "💪",
    title: "Sube en el ranking",
    description: "Gana XP, desbloquea logros y compite con otros estudiantes en tiempo real.",
  },
] as const

export function HowItWorksSection() {
  return (
    <section className="w-full py-28 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#003087]/10 to-transparent pointer-events-none" />

      {/* Centered Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full text-center mb-20"
        >
          <h2 className="text-5xl lg:text-6xl font-black text-white mb-6">¿Cómo funciona CodePlay?</h2>
          <p className="text-xl text-white/60 max-w-3xl mx-auto">
            4 sencillos pasos para transformarte en un programador legendario
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="w-full flex flex-col sm:flex-row justify-center gap-8 flex-wrap">
          {STEPS.map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.6 }}
              className="flex flex-col items-center text-center p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-[#F5C518]/40 hover:bg-white/10 transition-all min-w-xs flex-1 max-w-xs"
            >
              {/* Step number badge */}
              <div className="w-16 h-16 rounded-full bg-[#F5C518] text-[#0D1B2A] flex items-center justify-center font-black text-2xl shadow-lg mb-5">
                {item.step}
              </div>

              {/* Emoji */}
              <span className="text-6xl mb-5">{item.emoji}</span>

              {/* Content */}
              <h3 className="text-xl font-black text-white mb-3">{item.title}</h3>
              <p className="text-base text-white/60 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
