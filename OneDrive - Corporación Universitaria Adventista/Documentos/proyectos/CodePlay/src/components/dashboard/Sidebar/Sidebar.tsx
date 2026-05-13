import { useNavigate } from 'react-router-dom'
import { SidebarNav } from './SidebarNav'
import { SidebarPlayerCard } from './SidebarPlayerCard'
import { useAuth } from '../../../hooks/useAuth'
import { Button } from '../../ui/Button'

export function Sidebar() {
  const { profile, signOut } = useAuth()
  const navigate = useNavigate()

  async function handleSignOut() {
    await signOut()
    navigate('/')
  }

  return (
    <aside className="flex flex-col justify-between h-screen w-64 bg-[#0D1B2A] border-r border-white/10 p-5">
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-2 px-1">
          <span className="text-2xl">🐦</span>
          <span className="text-xl font-black text-[#F5C518] tracking-tight">CodePlay</span>
        </div>

        {profile && <SidebarPlayerCard profile={profile} />}

        <SidebarNav />
      </div>

      <Button variant="ghost" size="sm" onClick={handleSignOut} className="w-full">
        Cerrar sesión
      </Button>
    </aside>
  )
}
