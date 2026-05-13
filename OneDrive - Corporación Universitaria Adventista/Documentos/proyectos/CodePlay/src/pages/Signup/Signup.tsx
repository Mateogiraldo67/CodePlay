import { Link, useNavigate } from 'react-router-dom'
import { NavBar } from '../../components/landing/NavBar'
import { ROUTES } from '../../constants/routes'

export function Signup() {
  const navigate = useNavigate()

  return (
    <>
      <NavBar />
      <main className="min-h-screen bg-[#0D1B2A] relative overflow-hidden flex items-center justify-center px-4 py-12">
        {/* Background decorations */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#003087]/40 via-[#0D1B2A] to-[#0D1B2A] pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#F5C518]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#CE1126]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-[#003087]/15 rounded-full blur-3xl pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 w-full max-w-md flex flex-col gap-8">
          <div className="text-center">
            <span className="text-5xl animate-bounce">🐦</span>
            <h1 className="text-4xl font-black text-white mt-4">
              Únete a <span className="text-[#F5C518]">CodePlay</span>
            </h1>
            <p className="text-white/60 text-base mt-2">Crea tu cuenta y empieza a explorar</p>
          </div>

          <div className="bg-white/5 border border-white/20 backdrop-blur-sm rounded-3xl p-8 flex flex-col gap-4 shadow-2xl hover:border-white/40 transition-all">
            <button
              onClick={() => navigate(ROUTES.DASHBOARD)}
              className="w-full py-3 rounded-xl bg-[#F5C518] text-[#0D1B2A] font-black text-lg hover:brightness-110 transition-all shadow-lg"
            >
              Crear cuenta e ingresar
            </button>

            <div className="space-y-4">
              <div>
                <label className="text-white text-sm font-semibold mb-2 block">Nombre</label>
                <input
                  type="text"
                  placeholder="Tu nombre completo"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[#F5C518]/50 transition-colors"
                  disabled
                />
              </div>

              <div>
                <label className="text-white text-sm font-semibold mb-2 block">Correo electrónico</label>
                <input
                  type="email"
                  placeholder="tu@correo.com"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[#F5C518]/50 transition-colors"
                  disabled
                />
              </div>

              <div>
                <label className="text-white text-sm font-semibold mb-2 block">Contraseña</label>
                <input
                  type="password"
                  placeholder="Tu contraseña"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[#F5C518]/50 transition-colors"
                  disabled
                />
              </div>
            </div>

            <div className="flex items-center gap-3 my-1">
              <hr className="flex-1 border-white/20" />
              <span className="text-white/40 text-xs">o</span>
              <hr className="flex-1 border-white/20" />
            </div>

            <button className="w-full py-3 rounded-lg bg-white text-[#0D1B2A] font-black flex items-center justify-center gap-2 hover:brightness-90 transition-all shadow-lg">
              <span>🔍</span> Continuar con Google
            </button>
          </div>

          <p className="text-center text-white/60 text-sm">
            ¿Ya tienes cuenta?{' '}
            <Link to={ROUTES.LOGIN} className="text-[#F5C518] font-semibold hover:underline">
              Inicia sesión
            </Link>
          </p>
        </div>
      </main>
    </>
  )
}
