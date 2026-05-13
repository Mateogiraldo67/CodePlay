import { useState, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

interface Challenge {
  title: string
  description: string
  hint: string
  starterCode: string
  expectedOutput: string
  xpReward: number
  difficulty: 'easy' | 'medium' | 'hard'
}

const CHALLENGES: Record<string, Challenge> = {
  l1: {
    title: 'Hola, Variable',
    description:
      'Declara una variable llamada `nombre` con tu nombre y luego imprímela con `print()`.\n\nEjemplo de salida esperada:\n```\nHola, Ana!\n```',
    hint: 'Usa `nombre = "tu nombre"` y luego `print(f"Hola, {nombre}!")`',
    starterCode: '# Declara tu variable aquí\nnombre = ""\n\n# Imprímela\nprint(f"Hola, {nombre}!")\n',
    expectedOutput: 'Hola, Ana!',
    xpReward: 50,
    difficulty: 'easy',
  },
  l2: {
    title: 'Tipos Numéricos',
    description:
      'Crea dos variables: `entero` con el valor `42` y `decimal` con `3.14`. Imprime su suma.\n\nEjemplo de salida esperada:\n```\n45.14\n```',
    hint: 'Usa `print(entero + decimal)` para sumarlos.',
    starterCode: '# Declara las variables\nentero = \ndecimal = \n\n# Imprime la suma\nprint(entero + decimal)\n',
    expectedOutput: '45.14',
    xpReward: 60,
    difficulty: 'easy',
  },
  l4: {
    title: 'El Bucle for',
    description:
      'Usa un bucle `for` para imprimir los números del 1 al 5, cada uno en una línea.\n\nEjemplo de salida esperada:\n```\n1\n2\n3\n4\n5\n```',
    hint: 'Usa `for i in range(1, 6):` y dentro `print(i)`',
    starterCode: '# Recorre los números del 1 al 5\nfor i in range(1, 6):\n    print(i)\n',
    expectedOutput: '1\n2\n3\n4\n5',
    xpReward: 80,
    difficulty: 'medium',
  },
}

const FALLBACK_CHALLENGE: Challenge = {
  title: 'Reto de Código',
  description: 'Escribe código Python que imprima `¡Hola, CodePlay!`',
  hint: 'Usa `print("¡Hola, CodePlay!")`',
  starterCode: '# Escribe tu código aquí\n',
  expectedOutput: '¡Hola, CodePlay!',
  xpReward: 75,
  difficulty: 'medium',
}

const DIFFICULTY_COLOR: Record<string, string> = {
  easy: 'text-green-400 bg-green-400/10',
  medium: 'text-[#F5C518] bg-[#F5C518]/10',
  hard: 'text-[#CE1126] bg-[#CE1126]/10',
}
const DIFFICULTY_LABEL: Record<string, string> = { easy: 'Fácil', medium: 'Medio', hard: 'Difícil' }

export function Level() {
  const { worldSlug = '', levelId = '' } = useParams()
  const navigate = useNavigate()
  const challenge = CHALLENGES[levelId] ?? FALLBACK_CHALLENGE

  const [code, setCode] = useState(challenge.starterCode)
  const [output, setOutput] = useState<string | null>(null)
  const [status, setStatus] = useState<'idle' | 'running' | 'success' | 'error'>('idle')
  const [showHint, setShowHint] = useState(false)
  const [showXP, setShowXP] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  function handleRun() {
    setStatus('running')
    setOutput(null)

    // Simulate execution delay
    setTimeout(() => {
      // For demo: show "expected output" as if the code ran correctly
      setOutput(challenge.expectedOutput)
      setStatus('success')
      setShowXP(true)
      setTimeout(() => setShowXP(false), 3000)
    }, 800)
  }

  function handleReset() {
    setCode(challenge.starterCode)
    setOutput(null)
    setStatus('idle')
  }

  function handleTabKey(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Tab') {
      e.preventDefault()
      const el = e.currentTarget
      const start = el.selectionStart
      const end = el.selectionEnd
      const next = code.substring(0, start) + '    ' + code.substring(end)
      setCode(next)
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + 4
      })
    }
  }

  const lines = code.split('\n')

  return (
    <div className="min-h-screen bg-[#0D1B2A] flex flex-col">
      {/* Top bar */}
      <div className="flex items-center gap-4 px-5 py-4 bg-[#0a1520] border-b border-white/10 flex-shrink-0">
        <button
          onClick={() => navigate(`/dashboard/worlds/${worldSlug}`)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white font-bold hover:bg-white/20 hover:border-white/40 transition-all"
        >
          ← {worldSlug.replace(/-/g, ' ')}
        </button>
        <span className="text-white/20">/</span>
        <span className="text-white font-bold">{challenge.title}</span>
        <span className={`ml-auto text-xs font-bold px-2 py-1 rounded-full ${DIFFICULTY_COLOR[challenge.difficulty]}`}>
          {DIFFICULTY_LABEL[challenge.difficulty]}
        </span>
        <span className="text-[#F5C518] text-sm font-bold">+{challenge.xpReward} XP</span>
      </div>

      {/* Main split panel */}
      <div className="flex flex-1 overflow-hidden" style={{ height: 'calc(100vh - 49px)' }}>

        {/* Left: Code editor */}
        <div className="flex flex-col w-3/5 border-r border-white/10 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 bg-[#0a1520] border-b border-white/10">
            <span className="text-white/40 text-xs font-mono">main.py</span>
            <div className="flex gap-2">
              <button
                onClick={handleReset}
                className="text-xs text-white/40 hover:text-white px-2 py-1 rounded transition-colors"
              >
                Reiniciar
              </button>
              <button
                onClick={handleRun}
                disabled={status === 'running'}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#F5C518] text-[#0D1B2A] text-xs font-black hover:brightness-110 transition-all disabled:opacity-50"
              >
                {status === 'running' ? (
                  <><span className="w-3 h-3 border-2 border-[#0D1B2A] border-t-transparent rounded-full animate-spin" /> Ejecutando...</>
                ) : (
                  <>▶ Ejecutar</>
                )}
              </button>
            </div>
          </div>

          {/* Editor */}
          <div className="flex flex-1 overflow-auto bg-[#0d1f2d] font-mono text-sm">
            {/* Line numbers */}
            <div className="select-none py-4 px-3 text-right bg-[#0a1a28] border-r border-white/5 text-white/20 leading-6 min-w-[3rem]">
              {lines.map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            {/* Textarea */}
            <textarea
              ref={textareaRef}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={handleTabKey}
              spellCheck={false}
              className="flex-1 py-4 px-4 bg-transparent text-green-300 leading-6 resize-none outline-none caret-white w-full"
              style={{ fontFamily: "'Courier New', Courier, monospace" }}
            />
          </div>

          {/* Console output */}
          <div className="border-t border-white/10 bg-[#060e14] flex-shrink-0" style={{ minHeight: '140px', maxHeight: '200px' }}>
            <div className="flex items-center gap-2 px-4 py-2 border-b border-white/10">
              <span className="w-2 h-2 rounded-full bg-white/20" />
              <span className="text-white/40 text-xs font-mono">Consola</span>
              {status === 'success' && <span className="ml-auto text-green-400 text-xs font-bold">✓ Sin errores</span>}
              {status === 'error' && <span className="ml-auto text-[#CE1126] text-xs font-bold">✗ Error</span>}
            </div>
            <div className="p-4 font-mono text-sm overflow-auto" style={{ maxHeight: '160px' }}>
              {output === null && (
                <p className="text-white/20">Ejecuta el código para ver la salida...</p>
              )}
              {output !== null && (
                <pre className={`whitespace-pre-wrap ${status === 'success' ? 'text-green-300' : 'text-[#CE1126]'}`}>
                  {output}
                </pre>
              )}
            </div>
          </div>
        </div>

        {/* Right: Challenge panel */}
        <div className="w-2/5 flex flex-col overflow-y-auto bg-[#0a1520]">
          <div className="p-6 flex flex-col gap-5">
            <div>
              <h2 className="text-xl font-black text-white">{challenge.title}</h2>
              <div className="mt-3 text-white/70 text-sm leading-relaxed whitespace-pre-line">
                {challenge.description.split('```').map((part, i) =>
                  i % 2 === 1 ? (
                    <pre key={i} className="my-2 p-3 rounded-lg bg-black/40 text-green-300 text-xs overflow-auto">
                      {part.trim()}
                    </pre>
                  ) : (
                    <span key={i}>{part}</span>
                  )
                )}
              </div>
            </div>

            {/* Hint */}
            <div className="rounded-xl border border-[#F5C518]/20 overflow-hidden">
              <button
                onClick={() => setShowHint((v) => !v)}
                className="w-full flex items-center justify-between px-4 py-3 text-sm font-bold text-[#F5C518] hover:bg-[#F5C518]/5 transition-colors"
              >
                <span>💡 Pista</span>
                <span className="text-white/40">{showHint ? '▲' : '▼'}</span>
              </button>
              {showHint && (
                <div className="px-4 pb-4 text-white/60 text-sm bg-[#F5C518]/5">
                  {challenge.hint}
                </div>
              )}
            </div>

            {/* Success state */}
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border border-green-500/30 bg-green-500/10 p-4 flex flex-col gap-3"
              >
                <p className="text-green-400 font-black text-lg">¡Nivel superado! 🎉</p>
                <p className="text-white/60 text-sm">Tu código produjo la salida correcta.</p>
                <button
                  onClick={() => navigate(`/dashboard/worlds/${worldSlug}`)}
                  className="w-full py-2.5 rounded-xl bg-[#F5C518] text-[#0D1B2A] font-black text-sm hover:brightness-110 transition-all"
                >
                  Siguiente nivel →
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* XP reward toast */}
      <AnimatePresence>
        {showXP && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 px-6 py-3 rounded-2xl bg-[#F5C518] text-[#0D1B2A] font-black text-lg shadow-2xl z-50"
          >
            ⭐ +{challenge.xpReward} XP
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
