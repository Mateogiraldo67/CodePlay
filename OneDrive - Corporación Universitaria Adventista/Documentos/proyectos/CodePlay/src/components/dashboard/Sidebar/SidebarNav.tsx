import { NavLink } from 'react-router-dom'
import { ROUTES } from '../../../constants/routes'

const NAV_ITEMS = [
  { label: 'Mundos', to: ROUTES.WORLDS, icon: '🗺️' },
  { label: 'Logros', to: `${ROUTES.DASHBOARD}/achievements`, icon: '🏆' },
  { label: 'Ranking', to: `${ROUTES.DASHBOARD}/leaderboard`, icon: '📊' },
] as const

export function SidebarNav() {
  return (
    <nav className="flex flex-col gap-1">
      {NAV_ITEMS.map(({ label, to, icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200
            ${isActive ? 'bg-[#F5C518]/20 text-[#F5C518]' : 'text-white/60 hover:bg-white/5 hover:text-white'}`
          }
        >
          <span className="text-lg">{icon}</span>
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
