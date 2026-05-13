import { useState } from 'react'
import { motion } from 'framer-motion'

export function ContactoSection() {
  const [formData, setFormData] = useState({ nombre: '', email: '', mensaje: '' })
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ nombre: '', email: '', mensaje: '' })
  }

  const CONTACT_METHODS = [
    {
      icon: '📧',
      title: 'Email',
      value: 'hello@codeplay.co',
      href: 'mailto:hello@codeplay.co',
    },
    {
      icon: '💬',
      title: 'Discord',
      value: 'Únete a nuestra comunidad',
      href: '#',
    },
    {
      icon: '📱',
      title: 'Twitter',
      value: '@CodePlayCO',
      href: '#',
    },
  ]

  return (
    <section id="contact" className="py-28 px-6 bg-gradient-to-b from-[#0D1B2A] via-[#003087]/10 to-[#0D1B2A]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl lg:text-6xl font-black text-white mb-6">Ponte en Contacto</h2>
          <p className="text-xl text-white/60 max-w-3xl mx-auto">
            ¿Tienes preguntas, sugerencias o solo quieres saludar? ¡Nos encantaría escucharte!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mx-auto">
          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <input
                type="text"
                placeholder="Tu nombre"
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                className="w-full px-5 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:border-[#F5C518] focus:outline-none transition-colors"
                required
              />
              <input
                type="email"
                placeholder="Tu email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-5 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:border-[#F5C518] focus:outline-none transition-colors"
                required
              />
              <textarea
                placeholder="Tu mensaje"
                value={formData.mensaje}
                onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                rows={6}
                className="w-full px-5 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:border-[#F5C518] focus:outline-none transition-colors resize-none"
                required
              />
              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-[#F5C518] text-[#0D1B2A] font-black text-lg hover:brightness-110 transition-all shadow-lg"
              >
                Enviar Mensaje
              </button>
              {submitted && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-green-400 text-center font-bold"
                >
                  ✓ Mensaje enviado correctamente
                </motion.p>
              )}
            </form>
          </motion.div>

          {/* Contact methods */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <h3 className="text-2xl font-black text-white mb-2">Otras formas de contactarnos</h3>
            {CONTACT_METHODS.map((method, i) => (
              <motion.a
                key={method.title}
                href={method.href}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-5 p-6 rounded-2xl border border-white/10 bg-white/5 hover:border-[#F5C518]/40 hover:bg-white/10 transition-all group cursor-pointer"
              >
                <span className="text-5xl group-hover:scale-110 transition-transform">{method.icon}</span>
                <div>
                  <p className="font-bold text-white text-lg">{method.title}</p>
                  <p className="text-white/60 text-base">{method.value}</p>
                </div>
              </motion.a>
            ))}

            <div className="mt-8 p-6 rounded-2xl bg-[#F5C518]/10 border border-[#F5C518]/30">
              <p className="text-white/70 text-base leading-relaxed">
                <span className="font-bold text-[#F5C518]">💡 Tip:</span> Si encuentras un bug o tienes una sugerencia sobre 
                la plataforma, también puedes reportarlo directamente en GitHub.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
