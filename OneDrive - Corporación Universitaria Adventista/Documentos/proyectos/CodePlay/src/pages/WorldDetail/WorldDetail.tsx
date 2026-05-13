import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { WORLDS_META, WORLD_META_FALLBACK } from '../../constants/worlds'

type LevelStatus = 'completed' | 'current' | 'locked'

interface MockLevel {
  id: string
  title: string
  description: string
  xpReward: number
  difficulty: 'easy' | 'medium' | 'hard'
  status: LevelStatus
}

const WORLD_LEVELS: Record<string, MockLevel[]> = {
  'variables-y-tipos': [
    { id: 'l1', title: 'Hola, Variable', description: 'Declara tu primera variable y muéstrala en pantalla.', xpReward: 50, difficulty: 'easy', status: 'completed' },
    { id: 'l2', title: 'Tipos Numéricos', description: 'Aprende la diferencia entre enteros y decimales.', xpReward: 60, difficulty: 'easy', status: 'completed' },
    { id: 'l3', title: 'Cadenas de Texto', description: 'Crea y combina strings en Python.', xpReward: 60, difficulty: 'easy', status: 'completed' },
    { id: 'l4', title: 'Booleanos', description: 'Verdadero o Falso: los valores booleanos del código.', xpReward: 70, difficulty: 'easy', status: 'completed' },
    { id: 'l5', title: 'Conversión de Tipos', description: 'Convierte entre int, float y str.', xpReward: 80, difficulty: 'medium', status: 'completed' },
    { id: 'l6', title: 'Constantes', description: 'Declara valores que no deben cambiar.', xpReward: 80, difficulty: 'medium', status: 'completed' },
    { id: 'l7', title: 'Entrada del Usuario', description: 'Usa input() para recibir datos del jugador.', xpReward: 90, difficulty: 'medium', status: 'completed' },
    { id: 'l8', title: 'Reto Final: El Inventario', description: 'Crea un inventario de héroe con variables tipadas.', xpReward: 150, difficulty: 'hard', status: 'completed' },
  ],
  'estructuras-de-control': [
    { id: 'l1', title: 'Si o No: if/else', description: 'Tu primer condicional en la montaña andina.', xpReward: 60, difficulty: 'easy', status: 'completed' },
    { id: 'l2', title: 'Múltiples Caminos: elif', description: 'Maneja varios casos con elif.', xpReward: 70, difficulty: 'easy', status: 'completed' },
    { id: 'l3', title: 'Primer Bucle: while', description: 'Escala la montaña con un bucle while.', xpReward: 80, difficulty: 'medium', status: 'completed' },
    { id: 'l4', title: 'El Bucle for', description: 'Itera sobre una secuencia de elementos.', xpReward: 80, difficulty: 'medium', status: 'current' },
    { id: 'l5', title: 'break y continue', description: 'Controla el flujo dentro de tus bucles.', xpReward: 90, difficulty: 'medium', status: 'locked' },
    { id: 'l6', title: 'Bucles Anidados', description: 'Un bucle dentro de otro bucle.', xpReward: 100, difficulty: 'hard', status: 'locked' },
    { id: 'l7', title: 'Operadores Lógicos', description: 'Combina condiciones con and, or, not.', xpReward: 90, difficulty: 'medium', status: 'locked' },
    { id: 'l8', title: 'match/case', description: 'La sentencia switch moderna de Python.', xpReward: 100, difficulty: 'hard', status: 'locked' },
    { id: 'l9', title: 'Comprensiones', description: 'Crea listas en una sola línea elegante.', xpReward: 110, difficulty: 'hard', status: 'locked' },
    { id: 'l10', title: 'Reto Final: El Laberinto', description: 'Navega un laberinto con bucles y condiciones.', xpReward: 200, difficulty: 'hard', status: 'locked' },
  ],
}

const DIFFICULTY_LABEL: Record<string, string> = { easy: 'Fácil', medium: 'Medio', hard: 'Difícil' }
const DIFFICULTY_COLOR: Record<string, string> = {
  easy: 'text-green-400',
  medium: 'text-[#F5C518]',
  hard: 'text-[#CE1126]',
}

export function WorldDetail() {
  const { worldSlug = '' } = useParams()
  const navigate = useNavigate()
  const meta = WORLDS_META[worldSlug] ?? WORLD_META_FALLBACK
  const levels = WORLD_LEVELS[worldSlug] ?? WORLD_LEVELS['estructuras-de-control']

  const completed = levels.filter((l) => l.status === 'completed').length

  return (
    <div className="min-h-screen bg-[#0D1B2A] p-6 pt-20">
      <button
        onClick={() => navigate('/dashboard/worlds')}
        className="mb-8 flex items-center gap-3 px-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white font-bold text-lg hover:bg-white/20 hover:border-white/40 transition-all shadow-lg"
      >
        ← Volver a Mundos
      </button>

      {/* Header */}
      <div
        className="relative rounded-3xl p-8 mb-8 overflow-hidden border border-white/10"
        style={{ background: `linear-gradient(135deg, ${meta.primaryColor}22, #0D1B2A)` }}
      >
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{ background: `radial-gradient(circle at 80% 50%, ${meta.primaryColor}, transparent 60%)` }}
        />
        <div className="relative flex items-center gap-5">
          <span className="text-7xl">{meta.emoji}</span>
          <div>
            <p className="text-white/50 text-sm font-semibold uppercase tracking-widest">{meta.region}</p>
            <h1 className="text-3xl font-black text-white mt-1 capitalize">{worldSlug.replace(/-/g, ' ')}</h1>
            <p className="text-white/60 text-sm mt-2">{completed} / {levels.length} niveles completados</p>
            <div className="mt-3 w-64 h-2 rounded-full bg-white/10">
              <div
                className="h-2 rounded-full transition-all"
                style={{ width: `${(completed / levels.length) * 100}%`, background: meta.primaryColor }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Levels list */}
      <div className="flex flex-col gap-3 max-w-2xl">
        {levels.map((level, i) => {
          const isLocked = level.status === 'locked'
          const isCurrent = level.status === 'current'
          const isCompleted = level.status === 'completed'

          return (
            <motion.div
              key={level.id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              onClick={() => !isLocked && navigate(`/dashboard/worlds/${worldSlug}/levels/${level.id}`)}
              className={`flex items-center gap-4 p-5 rounded-2xl border transition-all
                ${isLocked ? 'opacity-40 cursor-not-allowed border-white/10 bg-white/5' : ''}
                ${isCurrent ? 'cursor-pointer border-[#F5C518]/40 bg-[#F5C518]/5 hover:bg-[#F5C518]/10' : ''}
                ${isCompleted ? 'cursor-pointer border-white/10 bg-white/5 hover:bg-white/10' : ''}
              `}
            >
              {/* Status icon */}
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-black flex-shrink-0
                ${isCompleted ? 'bg-green-500/20 text-green-400' : ''}
                ${isCurrent ? 'bg-[#F5C518]/20 text-[#F5C518]' : ''}
                ${isLocked ? 'bg-white/10 text-white/30' : ''}
              `}>
                {isCompleted ? '✓' : isCurrent ? '▶' : '🔒'}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-bold text-white text-base">{level.title}</p>
                  {isCurrent && (
                    <span className="text-xs font-black uppercase tracking-wider bg-[#F5C518] text-[#0D1B2A] px-3 py-1 rounded-full">
                      Siguiente
                    </span>
                  )}
                </div>
                <p className="text-white/50 text-sm mt-1 truncate">{level.description}</p>
              </div>

              <div className="flex flex-col items-end gap-1 flex-shrink-0">
                <span className={`text-sm font-semibold ${DIFFICULTY_COLOR[level.difficulty]}`}>
                  {DIFFICULTY_LABEL[level.difficulty]}
                </span>
                <span className="text-sm text-[#F5C518] font-bold">+{level.xpReward} XP</span>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
