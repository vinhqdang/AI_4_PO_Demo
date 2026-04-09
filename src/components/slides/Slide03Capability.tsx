import { useState } from 'react'
import { motion } from 'framer-motion'

const PHASES = ['Strategy', 'BA', 'PO', 'Development', 'Testing', 'Operations']
const CAPABILITIES = [
  {
    area: 'Requirement Capture',
    phases: [false, true, false, false, false, false],
    maturity: [0, 5, 0, 0, 0, 0],
  },
  {
    area: 'Document Generation',
    phases: [false, true, true, false, false, false],
    maturity: [0, 5, 4, 0, 0, 0],
  },
  {
    area: 'Backlog Management',
    phases: [false, false, true, false, false, false],
    maturity: [0, 0, 5, 0, 0, 0],
  },
  {
    area: 'Sprint Planning',
    phases: [false, false, true, false, false, false],
    maturity: [0, 0, 5, 0, 0, 0],
  },
  {
    area: 'Code Generation',
    phases: [false, false, false, true, false, false],
    maturity: [0, 0, 0, 5, 0, 0],
  },
  {
    area: 'Code Review',
    phases: [false, false, false, true, false, false],
    maturity: [0, 0, 0, 4, 0, 0],
  },
  {
    area: 'Test Generation',
    phases: [false, false, false, false, true, false],
    maturity: [0, 0, 0, 0, 5, 0],
  },
  {
    area: 'Bug Detection',
    phases: [false, false, false, true, true, false],
    maturity: [0, 0, 0, 3, 5, 0],
  },
  {
    area: 'Monitoring & Alerts',
    phases: [false, false, false, false, false, true],
    maturity: [0, 0, 0, 0, 0, 4],
  },
  {
    area: 'Strategic Insights',
    phases: [true, false, false, false, false, true],
    maturity: [4, 0, 0, 0, 0, 5],
  },
]

const MATURITY_COLORS = ['', '', 'bg-emerald-500/20', 'bg-emerald-500/40', 'bg-emerald-500/65', 'bg-emerald-500']
const MATURITY_TEXT = ['', '', 'text-emerald-700', 'text-emerald-600', 'text-emerald-400', 'text-emerald-300']

export function Slide03Capability() {
  const [hoveredPhase, setHoveredPhase] = useState<number | null>(null)
  const [hoveredArea, setHoveredArea] = useState<number | null>(null)

  return (
    <div className="min-h-full flex flex-col justify-center p-12">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 mb-6"
      >
        <div className="h-px w-12 bg-emerald-500/50" />
        <span className="text-xs text-emerald-400 font-medium tracking-widest uppercase">
          Full Capability View
        </span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-white mb-2"
      >
        AI across every delivery phase
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-slate-400 text-sm mb-8"
      >
        Hover over phases or capabilities to explore. Green intensity = AI maturity.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-xl border border-white/8 overflow-hidden"
      >
        {/* Header row */}
        <div className="grid bg-white/4 border-b border-white/8"
          style={{ gridTemplateColumns: '200px repeat(6, 1fr)' }}>
          <div className="px-4 py-3 text-xs text-slate-600 font-medium">AI Capability</div>
          {PHASES.map((phase, i) => (
            <button
              key={phase}
              onMouseEnter={() => setHoveredPhase(i)}
              onMouseLeave={() => setHoveredPhase(null)}
              className={`
                px-3 py-3 text-xs font-display font-semibold text-center transition-colors duration-150
                ${hoveredPhase === i ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-400'}
                ${i === 1 || i === 2 ? 'text-cyan-400' : ''}
              `}
            >
              {phase}
              {(i === 1 || i === 2) && (
                <div className="text-[9px] text-cyan-500/70 font-normal mt-0.5">★ Focus</div>
              )}
            </button>
          ))}
        </div>

        {/* Data rows */}
        {CAPABILITIES.map((cap, rowIdx) => (
          <div
            key={cap.area}
            className={`grid border-b border-white/4 last:border-0 transition-colors duration-150
              ${hoveredArea === rowIdx ? 'bg-white/4' : ''}
            `}
            style={{ gridTemplateColumns: '200px repeat(6, 1fr)' }}
            onMouseEnter={() => setHoveredArea(rowIdx)}
            onMouseLeave={() => setHoveredArea(null)}
          >
            <div className="px-4 py-2.5 text-xs text-slate-400 font-medium flex items-center">
              {cap.area}
            </div>
            {cap.maturity.map((m, colIdx) => (
              <div
                key={colIdx}
                className={`
                  flex items-center justify-center py-2.5
                  ${hoveredPhase === colIdx ? 'bg-emerald-500/5' : ''}
                `}
              >
                {m > 0 && (
                  <div
                    className={`
                      w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold
                      transition-all duration-200
                      ${MATURITY_COLORS[m]} ${MATURITY_TEXT[m]}
                      ${hoveredPhase === colIdx || hoveredArea === rowIdx ? 'scale-110' : ''}
                    `}
                  >
                    {m === 5 ? '●●●' : m === 4 ? '●●○' : '●○○'}
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex items-center gap-6 mt-4 text-xs text-slate-600"
      >
        <span>Maturity:</span>
        {['Emerging', 'Established', 'Production-ready'].map((label, i) => (
          <div key={label} className="flex items-center gap-1.5">
            <div className={`w-3 h-3 rounded-sm ${MATURITY_COLORS[i + 3]}`} />
            <span>{label}</span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}
