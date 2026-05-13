import { motion } from 'framer-motion'

const FEATURES = [
  {
    title: 'Aprendizaje Gamificado',
    description: 'Cada nivel superado te acerca a ser un programador legendario. Gana XP, desbloquea avatares y logros.',
    icon: '🎮',
  },
  {
    title: 'Código Real',
    description: 'No es teoría. Escribe código Python real que ejecuta, se evalúa y te da feedback inmediato.',
    icon: '💻',
  },
  {
    title: 'Colombiano de Corazón',
    description: 'Cada mundo representa una región de Colombia. Aprende programación explorando nuestro país.',
    icon: '🇨🇴',
  },
  {
    title: 'Comunidad Global',
    description: 'Compite en rankings en tiempo real con otros estudiantes de toda Latinoamérica.',
    icon: '🌍',
  },
  {
    title: '100% Gratis',
    description: 'Sin suscripciones ocultas. Acceso completo a todos los mundos y niveles sin costo.',
    icon: '🎁',
  },
  {
    title: 'Soporte Educativo',
    description: 'Pistas contextualizadas, ejemplos claros y una comunidad lista para ayudarte.',
    icon: '🤝',
  },
]

export function InformacionSection() {
  return (
    <section id="info" className="py-28 px-6 bg-gradient-to-b from-[#0D1B2A] via-[#003087]/10 to-[#0D1B2A]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl lg:text-6xl font-black text-white mb-6">¿Por qué CodePlay?</h2>
          <p className="text-xl text-white/60 max-w-3xl mx-auto">
            Una forma completamente nueva de aprender programación, diseñada para motivarte y desafiarte.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mx-auto place-content-center">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative p-8 rounded-3xl border border-white/10 bg-white/5 hover:border-[#F5C518]/40 hover:bg-white/10 transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#F5C518]/0 to-[#CE1126]/0 group-hover:from-[#F5C518]/5 group-hover:to-[#CE1126]/5 rounded-2xl transition-all" />
              <div className="relative">
                <span className="text-6xl mb-4 block">{feature.icon}</span>
                <h3 className="text-lg font-black text-white mb-3">{feature.title}</h3>
                <p className="text-white/60 leading-relaxed text-base">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
