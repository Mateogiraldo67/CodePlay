import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { ROUTES } from "../../../constants/routes"

export function HeroSection() {
  return (
    <section className="w-full min-h-screen bg-[#0D1B2A] relative overflow-hidden flex items-center justify-center">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#003087]/40 via-[#0D1B2A] to-[#0D1B2A] pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F5C518]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#CE1126]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Content Container - Centered */}
      <div className="relative z-10 w-full flex flex-col items-center justify-center px-6 py-32 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full flex flex-col items-center text-center"
        >
          {/* Logo */}
          <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 3, repeat: Infinity }} className="text-9xl mb-8">
            🐦
          </motion.div>

          {/* Heading */}
          <h1 className="text-6xl lg:text-7xl xl:text-8xl font-black text-white leading-tight mb-6">
            Aprende a <span className="text-[#F5C518]">Programar</span>
            <br />
            Explorando <span className="text-[#CE1126]">Colombia</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg lg:text-xl text-white/70 max-w-3xl mb-10 leading-relaxed">
            CodePlay es una plataforma gamificada donde aprenderás Python escribiendo código real, resolviendo retos inspirados en las regiones más hermosas de Colombia, compitiendo en rankings y desbloqueando logros increíbles.
          </p>

          {/* Feature Badges */}
          <div className="w-full flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#F5C518]/40 transition-all">
              <span className="text-4xl">🎮</span>
              <span className="text-sm font-bold text-[#F5C518]">Gamificado</span>
            </div>
            <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#CE1126]/40 transition-all">
              <span className="text-4xl">🌍</span>
              <span className="text-sm font-bold text-[#CE1126]">Colombiano</span>
            </div>
            <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#003087]/40 transition-all">
              <span className="text-4xl">💻</span>
              <span className="text-sm font-bold text-[#003087]">Código Real</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to={ROUTES.SIGNUP}
              className="px-12 py-4 bg-[#F5C518] text-[#0D1B2A] font-black text-lg rounded-2xl hover:brightness-110 transition-all shadow-lg"
            >
              Comenzar Gratis
            </Link>
            <Link
              to={ROUTES.LOGIN}
              className="px-12 py-4 border-2 border-white/30 text-white font-bold text-lg rounded-2xl hover:bg-white/10 transition-all shadow-lg"
            >
              Ya tengo cuenta
            </Link>
          </div>

          {/* Social Proof */}
          <div className="mt-16 pt-12 border-t border-white/10 w-full">
            <p className="text-white/50 text-sm mb-6">Únete a cientos de estudiantes aprendiendo en CodePlay</p>
            <div className="flex justify-center gap-12 flex-wrap">
              <div className="flex flex-col items-center">
                <span className="text-3xl font-black text-[#F5C518]">5K+</span>
                <span className="text-xs text-white/40 mt-2">Estudiantes</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-black text-[#CE1126]">50+</span>
                <span className="text-xs text-white/40 mt-2">Niveles</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-black text-[#003087]">100%</span>
                <span className="text-xs text-white/40 mt-2">Gratis</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
