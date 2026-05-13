import { motion } from 'framer-motion'

const TEAM = [
  {
    role: 'Creador & Visión',
    description: 'Gerson desarrolló CodePlay con la misión de hacer la programación accesible y divertida para todos los colombianos.',
    emoji: '🎯',
  },
  {
    role: 'Desarrolladores',
    description: 'Un equipo apasionado de ingenieros de software comprometidos con crear la mejor experiencia educativa.',
    emoji: '⚙️',
  },
  {
    role: 'Educadores',
    description: 'Profesionales en educación que diseñan currícula progresiva y retos que realmente enseñan.',
    emoji: '📚',
  },
]

export function QuienesSomosSection() {
  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl lg:text-6xl font-black text-white mb-6">Quiénes Somos</h2>
          <p className="text-xl text-white/60 max-w-3xl mx-auto">
            Somos un equipo de educadores y desarrolladores comprometidos con transformar la forma en que se enseña programación en Colombia.
          </p>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-20 p-10 rounded-3xl border-2 border-[#F5C518]/40 bg-[#F5C518]/5 text-center"
        >
          <h3 className="text-3xl font-black text-[#F5C518] mb-4">Nuestra Misión</h3>
          <p className="text-lg text-white/80 leading-relaxed max-w-3xl mx-auto">
            Democratizar el acceso a la educación en programación, creando una plataforma gamificada, inclusiva y enraizada en la cultura colombiana. 
            Creemos que cada persona, sin importar su trasfondo, tiene el potencial de ser un excelente programador.
          </p>
        </motion.div>

        {/* Team pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 mx-auto place-content-center">
          {TEAM.map((member, i) => (
            <motion.div
              key={member.role}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="flex flex-col items-center text-center gap-5 p-8 rounded-3xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all"
            >
              <span className="text-7xl">{member.emoji}</span>
              <h3 className="text-xl font-black text-white">{member.role}</h3>
              <p className="text-white/60 leading-relaxed text-base">{member.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-3xl font-black text-white mb-10">Nuestros Valores</h3>
          <div className="flex flex-wrap justify-center gap-4 mx-auto max-w-4xl">
            {['🌟 Accesibilidad', '🎓 Excelencia', '🤗 Comunidad', '🇨🇴 Identidad Local', '♻️ Sostenibilidad'].map((value) => (
              <span key={value} className="px-8 py-3 rounded-full bg-white/10 border border-white/20 text-white font-bold text-base">
                {value}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
