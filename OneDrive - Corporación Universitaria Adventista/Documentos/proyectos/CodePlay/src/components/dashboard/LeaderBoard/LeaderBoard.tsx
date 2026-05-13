import type { LeaderboardEntry } from '../../../types/progress.types'
import { LeaderBoardRow } from './LeaderBoardRow'
import { motion } from 'framer-motion'
import { AVATARS } from '../../../constants/avatars'

const MOCK_ENTRIES: LeaderboardEntry[] = [
  { userId: '1',        username: 'juanito_code',      avatarId: 'condor',          weeklyXp: 3200, rank: 1 },
  { userId: '2',        username: 'maria_dev',         avatarId: 'jaguar',          weeklyXp: 2850, rank: 2 },
  { userId: 'dev-user', username: 'dev_player',        avatarId: 'colibri',         weeklyXp: 1200, rank: 3 },
  { userId: '4',        username: 'camilo_java',       avatarId: 'serpiente',       weeklyXp: 980,  rank: 4 },
  { userId: '5',        username: 'diana_swift',       avatarId: 'oso_de_anteojos', weeklyXp: 920,  rank: 5 },
  { userId: '6',        username: 'esteban_rust',      avatarId: 'jaguar',          weeklyXp: 890,  rank: 6 },
  { userId: '7',        username: 'francisca_go',      avatarId: 'colibri',         weeklyXp: 850,  rank: 7 },
  { userId: '8',        username: 'gabriel_ruby',      avatarId: 'condor',          weeklyXp: 820,  rank: 8 },
  { userId: '9',        username: 'helena_kotlin',     avatarId: 'jaguar',          weeklyXp: 800,  rank: 9 },
  { userId: '10',       username: 'ignacio_clojure',   avatarId: 'serpiente',       weeklyXp: 780,  rank: 10 },
  { userId: '11',       username: 'jessica_scala',     avatarId: 'colibri',         weeklyXp: 760,  rank: 11 },
  { userId: '12',       username: 'kevin_elixir',      avatarId: 'jaguar',          weeklyXp: 740,  rank: 12 },
  { userId: '13',       username: 'laura_haskell',     avatarId: 'oso_de_anteojos', weeklyXp: 720,  rank: 13 },
  { userId: '14',       username: 'marco_coffeescript', avatarId: 'condor',          weeklyXp: 700,  rank: 14 },
  { userId: '15',       username: 'natalia_lua',       avatarId: 'jaguar',          weeklyXp: 680,  rank: 15 },
  { userId: '16',       username: 'oscar_perl',        avatarId: 'serpiente',       weeklyXp: 660,  rank: 16 },
  { userId: '17',       username: 'patricia_erlang',   avatarId: 'colibri',         weeklyXp: 640,  rank: 17 },
  { userId: '18',       username: 'quentin_julia',     avatarId: 'jaguar',          weeklyXp: 620,  rank: 18 },
  { userId: '19',       username: 'rosa_dart',         avatarId: 'oso_de_anteojos', weeklyXp: 600,  rank: 19 },
  { userId: '20',       username: 'santiago_groovy',   avatarId: 'condor',          weeklyXp: 580,  rank: 20 },
  { userId: '21',       username: 'teresa_vim',        avatarId: 'jaguar',          weeklyXp: 560,  rank: 21 },
  { userId: '22',       username: 'ulises_emacs',      avatarId: 'serpiente',       weeklyXp: 540,  rank: 22 },
  { userId: '23',       username: 'valeria_neovim',    avatarId: 'colibri',         weeklyXp: 520,  rank: 23 },
  { userId: '24',       username: 'walter_sed',        avatarId: 'jaguar',          weeklyXp: 500,  rank: 24 },
  { userId: '25',       username: 'xenia_awk',         avatarId: 'oso_de_anteojos', weeklyXp: 480,  rank: 25 },
  { userId: '26',       username: 'yasmin_tcl',        avatarId: 'condor',          weeklyXp: 460,  rank: 26 },
  { userId: '27',       username: 'zara_assembly',     avatarId: 'jaguar',          weeklyXp: 440,  rank: 27 },
  { userId: '28',       username: 'alejandro_bash',    avatarId: 'serpiente',       weeklyXp: 420,  rank: 28 },
  { userId: '29',       username: 'beatriz_angular',   avatarId: 'colibri',         weeklyXp: 400,  rank: 29 },
  { userId: '30',       username: 'carlos_vue',        avatarId: 'jaguar',          weeklyXp: 380,  rank: 30 },
  { userId: '31',       username: 'daniela_svelte',    avatarId: 'oso_de_anteojos', weeklyXp: 360,  rank: 31 },
  { userId: '32',       username: 'emilio_react',      avatarId: 'condor',          weeklyXp: 340,  rank: 32 },
  { userId: '33',       username: 'fabiana_express',   avatarId: 'jaguar',          weeklyXp: 320,  rank: 33 },
  { userId: '34',       username: 'german_nextjs',     avatarId: 'serpiente',       weeklyXp: 300,  rank: 34 },
  { userId: '35',       username: 'hernan_nuxt',       avatarId: 'colibri',         weeklyXp: 280,  rank: 35 },
  { userId: '36',       username: 'irene_remix',       avatarId: 'jaguar',          weeklyXp: 260,  rank: 36 },
  { userId: '37',       username: 'javier_astro',      avatarId: 'oso_de_anteojos', weeklyXp: 240,  rank: 37 },
  { userId: '38',       username: 'karla_qwik',        avatarId: 'condor',          weeklyXp: 220,  rank: 38 },
  { userId: '39',       username: 'luis_solid',        avatarId: 'jaguar',          weeklyXp: 200,  rank: 39 },
  { userId: '40',       username: 'magdalena_alpine',  avatarId: 'serpiente',       weeklyXp: 180,  rank: 40 },
  { userId: '41',       username: 'nicolas_htmx',      avatarId: 'colibri',         weeklyXp: 160,  rank: 41 },
  { userId: '42',       username: 'olivia_hotwire',    avatarId: 'jaguar',          weeklyXp: 140,  rank: 42 },
  { userId: '43',       username: 'pablo_turbo',       avatarId: 'oso_de_anteojos', weeklyXp: 120,  rank: 43 },
  { userId: '44',       username: 'quirina_fresh',     avatarId: 'condor',          weeklyXp: 100,  rank: 44 },
  { userId: '45',       username: 'raul_preact',       avatarId: 'jaguar',          weeklyXp: 90,   rank: 45 },
  { userId: '46',       username: 'silvana_lit',       avatarId: 'serpiente',       weeklyXp: 80,   rank: 46 },
  { userId: '47',       username: 'tarquino_stencil',  avatarId: 'colibri',         weeklyXp: 70,   rank: 47 },
  { userId: '48',       username: 'ursula_web',        avatarId: 'jaguar',          weeklyXp: 60,   rank: 48 },
  { userId: '49',       username: 'veronica_code',     avatarId: 'oso_de_anteojos', weeklyXp: 50,   rank: 49 },
  { userId: '50',       username: 'wilmer_dev',        avatarId: 'condor',          weeklyXp: 40,   rank: 50 },
]

export function LeaderBoard() {
  const topThree = MOCK_ENTRIES.slice(0, 3)
  const rest = MOCK_ENTRIES.slice(3)

  return (
    <div className="flex flex-col gap-8">
      {/* PODIUM - Top 3 */}
      <div className="flex items-end justify-center gap-4 h-64 py-8">
        {/* 2nd Place */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col items-center"
        >
          <div className="relative mb-3 w-20">
            <img
              src={AVATARS.find((a) => a.id === topThree[1].avatarId)?.imageUrl}
              alt={topThree[1].username}
              className="w-20 h-20 rounded-full object-contain bg-[#0D1B2A] border-4 border-[#CE1126]"
            />
            <span className="absolute -top-2 -right-2 bg-[#CE1126] text-white rounded-full w-8 h-8 flex items-center justify-center font-black text-sm">
              2
            </span>
          </div>
          <div className="bg-gradient-to-b from-[#CE1126]/30 to-[#CE1126]/10 border-2 border-[#CE1126]/50 rounded-xl p-4 text-center min-w-32">
            <div className="text-3xl font-black mb-1">🥈</div>
            <p className="text-sm font-bold text-white truncate">{topThree[1].username}</p>
            <p className="text-xs text-[#CE1126] font-black mt-2">{topThree[1].weeklyXp.toLocaleString()} XP</p>
          </div>
        </motion.div>

        {/* 1st Place - Más grande y alto */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0 }}
          className="flex flex-col items-center -mt-12"
        >
          <div className="relative mb-3 w-24">
            <img
              src={AVATARS.find((a) => a.id === topThree[0].avatarId)?.imageUrl}
              alt={topThree[0].username}
              className="w-24 h-24 rounded-full object-contain bg-[#0D1B2A] border-4 border-[#F5C518]"
            />
            <span className="absolute -top-3 -right-3 bg-[#F5C518] text-[#0D1B2A] rounded-full w-10 h-10 flex items-center justify-center font-black text-lg">
              1
            </span>
          </div>
          <div className="bg-gradient-to-b from-[#F5C518]/30 to-[#F5C518]/10 border-3 border-[#F5C518]/70 rounded-2xl p-6 text-center min-w-40 shadow-lg shadow-[#F5C518]/20">
            <div className="text-4xl font-black mb-2">🥇</div>
            <p className="text-base font-black text-[#F5C518]">{topThree[0].username}</p>
            <p className="text-sm text-[#F5C518] font-black mt-3">{topThree[0].weeklyXp.toLocaleString()} XP</p>
          </div>
        </motion.div>

        {/* 3rd Place */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col items-center"
        >
          <div className="relative mb-3 w-20">
            <img
              src={AVATARS.find((a) => a.id === topThree[2].avatarId)?.imageUrl}
              alt={topThree[2].username}
              className="w-20 h-20 rounded-full object-contain bg-[#0D1B2A] border-4 border-[#003087]"
            />
            <span className="absolute -top-2 -right-2 bg-[#003087] text-white rounded-full w-8 h-8 flex items-center justify-center font-black text-sm">
              3
            </span>
          </div>
          <div className="bg-gradient-to-b from-[#003087]/30 to-[#003087]/10 border-2 border-[#003087]/50 rounded-xl p-4 text-center min-w-32">
            <div className="text-3xl font-black mb-1">🥉</div>
            <p className="text-sm font-bold text-white truncate">{topThree[2].username}</p>
            <p className="text-xs text-[#003087] font-black mt-2">{topThree[2].weeklyXp.toLocaleString()} XP</p>
          </div>
        </motion.div>
      </div>

      {/* REST OF RANKINGS - 3 COLUMNS */}
      <div className="flex flex-col gap-6 border-t border-white/10 pt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {rest.map((entry) => (
            <LeaderBoardRow
              key={entry.userId}
              entry={entry}
              isCurrentUser={entry.userId === 'dev-user'}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
