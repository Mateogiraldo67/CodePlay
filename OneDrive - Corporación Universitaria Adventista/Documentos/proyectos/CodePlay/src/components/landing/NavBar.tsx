import { Link } from 'react-router-dom'
import { ROUTES } from '../../constants/routes'

export function NavBar() {
  return (
    <nav className="sticky top-0 z-50 bg-[#0D1B2A]/95 backdrop-blur-md border-b border-white/10 shadow-lg">
      <div className="w-full px-8 py-5 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <span className="text-3xl group-hover:scale-110 transition-transform">🐦</span>
          <h1 className="text-2xl lg:text-3xl font-black text-white">
            Code<span className="text-[#F5C518]">Play</span>
          </h1>
        </div>

        {/* CTA Buttons - Far right */}
        <div className="flex items-center gap-4">
          <Link
            to={ROUTES.LOGIN}
            className="hidden sm:block px-6 py-3 text-base font-bold text-white/70 hover:text-white transition-colors"
          >
            Iniciar sesión
          </Link>
          <Link
            to={ROUTES.SIGNUP}
            className="px-7 py-3 bg-[#F5C518] text-[#0D1B2A] text-base font-black rounded-xl hover:brightness-110 transition-all shadow-lg"
          >
            Comenzar
          </Link>
        </div>
      </div>
    </nav>
  )
}
