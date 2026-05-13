import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const TABS = [
  { id: 'info', label: 'Información', icon: 'ℹ️' },
  { id: 'about', label: 'Quiénes Somos', icon: '👥' },
  { id: 'contact', label: 'Contacto', icon: '💬' },
]

const FEATURES = [
  { emoji: '🎮', title: 'Gamificado', desc: 'Sistema de puntos, logros y rankings' },
  { emoji: '🐍', title: 'Python Real', desc: 'Código real en un sandbox seguro' },
  { emoji: '🇨🇴', title: 'Colombiano', desc: 'Retos inspirados en regiones de Colombia' },
  { emoji: '🏆', title: 'Competencia', desc: 'Compite con otros estudiantes' },
  { emoji: '📚', title: 'Aprende', desc: 'Desde cero hasta intermedio' },
  { emoji: '∞', title: '100% Gratis', desc: 'Sin límites ni pagos' },
]

const TEAM = [
  { emoji: '🎨', title: 'Creador', desc: 'Visión y diseño' },
  { emoji: '⚙️', title: 'Desarrolladores', desc: 'Ingeniería y código' },
  { emoji: '📖', title: 'Educadores', desc: 'Contenido y cursos' },
]

const CONTACT_METHODS = [
  { emoji: '📧', label: 'Email', value: 'info@codeplay.co' },
  { emoji: '🎮', label: 'Discord', value: '@codeplay' },
  { emoji: '𝕏', label: 'Twitter', value: '@codeplay_co' },
]

export function TabsSection() {
  const [activeTab, setActiveTab] = useState('info')
  const [formData, setFormData] = useState({ nombre: '', email: '', mensaje: '' })
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ nombre: '', email: '', mensaje: '' })
  }

  return (
    <section className="w-full py-28 px-6 relative">
      <div className="relative z-10 w-full max-w-6xl mx-auto">
        {/* Tab Buttons */}
        <div className="w-full flex justify-center gap-4 mb-16 flex-wrap">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-full font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-[#F5C518] text-[#0D1B2A] shadow-lg'
                  : 'bg-white/10 text-white border border-white/20 hover:border-white/40'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {/* INFORMACIÓN TAB */}
          {activeTab === 'info' && (
            <motion.div
              key="info"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              <div className="text-center mb-20">
                <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
                  ¿Qué es <span className="text-[#F5C518]">CodePlay</span>?
                </h2>
                <p className="text-lg text-white/70 max-w-3xl mx-auto">
                  Una plataforma revolucionaria para aprender programación de forma gamificada y divertida, explorando Colombia mientras programas en Python real.
                </p>
              </div>

              {/* Features Grid */}
              <div className="w-full flex flex-col sm:flex-row flex-wrap justify-center gap-6">
                {FEATURES.map((feature, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex-1 min-w-xs max-w-xs p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#F5C518]/40 transition-all text-center"
                  >
                    <div className="text-5xl mb-3">{feature.emoji}</div>
                    <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                    <p className="text-sm text-white/60">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* QUIÉNES SOMOS TAB */}
          {activeTab === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              <div className="text-center mb-16">
                <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
                  Nuestra <span className="text-[#CE1126]">Misión</span>
                </h2>
                <p className="text-lg text-white/70 max-w-3xl mx-auto">
                  Democratizar la educación en programación, haciéndola accesible, divertida y profundamente conectada con la realidad colombiana.
                </p>
              </div>

              {/* Team Pillars */}
              <div className="w-full flex flex-col sm:flex-row flex-wrap justify-center gap-6 mb-16">
                {TEAM.map((member, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex-1 min-w-xs max-w-xs p-8 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 text-center"
                  >
                    <div className="text-6xl mb-4">{member.emoji}</div>
                    <h3 className="text-2xl font-bold text-white mb-2">{member.title}</h3>
                    <p className="text-white/60">{member.desc}</p>
                  </motion.div>
                ))}
              </div>

              {/* Values */}
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-6">Nuestros Valores</h3>
                <div className="flex flex-wrap justify-center gap-3">
                  {['💡 Innovación', '🤝 Comunidad', '📈 Excelencia', '♻️ Sostenibilidad'].map((value) => (
                    <motion.div
                      key={value}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="px-6 py-3 rounded-full bg-[#F5C518]/20 border border-[#F5C518]/40 text-white font-bold"
                    >
                      {value}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* CONTACTO TAB */}
          {activeTab === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              <div className="text-center mb-16">
                <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
                  Ponte en <span className="text-[#003087]">Contacto</span>
                </h2>
                <p className="text-lg text-white/70 max-w-3xl mx-auto">
                  Escríbenos con preguntas, sugerencias o si quieres colaborar en el proyecto.
                </p>
              </div>

              <div className="w-full flex flex-col lg:flex-row gap-12 justify-center items-start">
                {/* Contact Form */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex-1 max-w-md w-full"
                >
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <input
                        type="text"
                        placeholder="Tu nombre"
                        value={formData.nombre}
                        onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                        className="w-full px-6 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[#F5C518]/50"
                        required
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        placeholder="Tu correo"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-6 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[#F5C518]/50"
                        required
                      />
                    </div>
                    <div>
                      <textarea
                        placeholder="Tu mensaje"
                        value={formData.mensaje}
                        onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                        rows={4}
                        className="w-full px-6 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[#F5C518]/50 resize-none"
                        required
                      />
                    </div>
                    <button type="submit" className="w-full px-6 py-3 rounded-lg bg-[#F5C518] text-[#0D1B2A] font-bold hover:brightness-110 transition-all">
                      Enviar Mensaje
                    </button>
                    {submitted && (
                      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-green-400 text-center font-bold">
                        ✓ Mensaje enviado correctamente
                      </motion.p>
                    )}
                  </form>
                </motion.div>

                {/* Contact Methods */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex-1 max-w-md w-full"
                >
                  <div className="space-y-4">
                    {CONTACT_METHODS.map((method, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#F5C518]/40 transition-all cursor-pointer"
                      >
                        <div className="text-3xl mb-2">{method.emoji}</div>
                        <div className="text-sm text-white/60 mb-1">{method.label}</div>
                        <div className="text-white font-bold break-all">{method.value}</div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
