import { useAuth } from '../../hooks/useAuth'
import { WelcomeBanner } from '../../components/dashboard/WelcomeBanner/WelcomeBanner'
import { WorldsSection } from './sections/WorldsSection'

export function Dashboard() {
  const { profile } = useAuth()

  return (
    <div className="flex flex-col gap-8 max-w-5xl mx-auto">
      {profile && <WelcomeBanner profile={profile} />}
      <WorldsSection />
    </div>
  )
}
