import { useNavigate } from 'react-router-dom'
import { NavBar } from '../../components/landing/NavBar'
import { HeroSection } from './sections/HeroSection'
import { ROUTES } from '../../constants/routes'

export function Landing() {
  const navigate = useNavigate()

  return (
    <main className="min-h-screen bg-[#0D1B2A]">
      <NavBar />
      <HeroSection />

      {import.meta.env.DEV && (
        <button
          onClick={() => navigate(ROUTES.DASHBOARD)}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F5C518] text-[#0D1B2A] text-xs font-bold shadow-lg hover:brightness-110 transition-all"
        >
          🛠️ Dev: Ver Dashboard
        </button>
      )}
    </main>
  )
}
