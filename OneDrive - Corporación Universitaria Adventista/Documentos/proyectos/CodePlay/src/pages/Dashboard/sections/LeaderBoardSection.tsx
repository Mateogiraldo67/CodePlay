import { LeaderBoard } from '../../../components/dashboard/LeaderBoard/LeaderBoard'

export function LeaderBoardSection() {
  return (
    <section className="w-full flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-4xl font-black text-white">🏆 Ranking Semanal</h2>
        <p className="text-white/60 text-sm">Compite con otros estudiantes y sube en la clasificación completando retos</p>
      </div>
      <LeaderBoard />
    </section>
  )
}
