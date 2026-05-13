import { AchievementList } from '../../../components/dashboard/AchievementList/AchievementList'

export function AchievementsSection() {
  return (
    <section className="flex flex-col gap-8 w-full">
      <div className="flex flex-col gap-3">
        <h2 className="text-4xl font-black text-white">Mis Logros</h2>
        <p className="text-white/60 text-lg">Desbloquea logros especiales mientras exploras Colombia</p>
      </div>
      <AchievementList />
    </section>
  )
}
