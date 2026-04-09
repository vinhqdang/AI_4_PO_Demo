import { motion } from 'framer-motion'
import { staggerContainer, staggerItem } from '../../lib/animation'

const ROLES = [
  {
    role: 'BA',
    label: 'Business Analyst',
    status: 'live',
    desc: 'Requirement elicitation, analysis, documentation',
    angle: 270,
    color: '#22d3ee',
  },
  {
    role: 'PO',
    label: 'Product Owner',
    status: 'live',
    desc: 'Backlog management, sprint planning, prioritization',
    angle: 330,
    color: '#34d399',
  },
  {
    role: 'DEV',
    label: 'Developer',
    status: 'next',
    desc: 'Code generation, review, documentation, refactoring',
    angle: 30,
    color: '#a78bfa',
  },
  {
    role: 'QA',
    label: 'QA Engineer',
    status: 'next',
    desc: 'Test generation, regression, bug detection',
    angle: 90,
    color: '#fb923c',
  },
  {
    role: 'OPS',
    label: 'Operations',
    status: 'future',
    desc: 'Monitoring, incident response, runbook automation',
    angle: 150,
    color: '#f472b6',
  },
  {
    role: 'STR',
    label: 'Strategy',
    status: 'future',
    desc: 'Roadmap intelligence, market analysis, OKR alignment',
    angle: 210,
    color: '#fbbf24',
  },
]

const STATUS_CONFIG = {
  live: { label: 'Now', color: 'text-emerald-400', badge: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400' },
  next: { label: 'Next', color: 'text-cyan-400', badge: 'bg-cyan-500/15 border-cyan-500/30 text-cyan-400' },
  future: { label: 'Future', color: 'text-slate-500', badge: 'bg-white/6 border-white/15 text-slate-500' },
}

const RADIUS = 150

function polarToXY(angle: number, radius: number) {
  const rad = (angle * Math.PI) / 180
  return {
    x: radius * Math.cos(rad),
    y: radius * Math.sin(rad),
  }
}

export function Slide09Scalability() {
  return (
    <div className="min-h-full flex flex-col justify-center p-12">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 mb-6"
      >
        <div className="h-px w-12 bg-emerald-500/50" />
        <span className="text-xs text-emerald-400 font-medium tracking-widest uppercase">
          Scalability
        </span>
      </motion.div>

      <div className="grid grid-cols-2 gap-12 items-center">
        {/* Radial diagram */}
        <div className="flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
            style={{ width: 380, height: 380 }}
          >
            <svg width="380" height="380" viewBox="-190 -190 380 380" className="absolute inset-0">
              {/* Outer rings */}
              {[50, 100, 150].map((r, i) => (
                <circle
                  key={r}
                  cx={0} cy={0} r={r}
                  fill="none"
                  stroke="rgba(255,255,255,0.04)"
                  strokeWidth={1}
                  strokeDasharray={i === 2 ? '4 4' : 'none'}
                />
              ))}

              {/* Spokes */}
              {ROLES.map((role) => {
                const outer = polarToXY(role.angle, RADIUS)
                return (
                  <motion.line
                    key={role.role}
                    x1={0} y1={0}
                    x2={outer.x} y2={outer.y}
                    stroke={role.color}
                    strokeWidth={1}
                    strokeOpacity={role.status === 'live' ? 0.5 : role.status === 'next' ? 0.25 : 0.1}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                  />
                )
              })}

              {/* Role nodes */}
              {ROLES.map((role, i) => {
                const pos = polarToXY(role.angle, RADIUS)
                const isLive = role.status === 'live'
                const isNext = role.status === 'next'

                return (
                  <motion.g
                    key={role.role}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + i * 0.1, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                  >
                    {/* Glow ring for live */}
                    {isLive && (
                      <circle
                        cx={pos.x} cy={pos.y} r={28}
                        fill={role.color}
                        fillOpacity={0.08}
                      />
                    )}

                    <circle
                      cx={pos.x} cy={pos.y} r={20}
                      fill={isLive ? role.color + '22' : 'rgba(255,255,255,0.04)'}
                      stroke={role.color}
                      strokeWidth={isLive ? 1.5 : isNext ? 1 : 0.5}
                      strokeOpacity={isLive ? 0.7 : isNext ? 0.4 : 0.2}
                    />
                    <text
                      x={pos.x} y={pos.y}
                      textAnchor="middle" dominantBaseline="middle"
                      fontSize={9}
                      fontWeight="bold"
                      fill={isLive ? role.color : isNext ? role.color + '99' : '#4a7095'}
                      fontFamily="Space Grotesk"
                    >
                      {role.role}
                    </text>
                  </motion.g>
                )
              })}

              {/* Center node */}
              <motion.g
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
              >
                <circle cx={0} cy={0} r={36} fill="#22d3ee" fillOpacity={0.12} stroke="#22d3ee" strokeWidth={1.5} strokeOpacity={0.4} />
                <text x={0} y={-5} textAnchor="middle" fontSize={8} fill="#22d3ee" fontFamily="Space Grotesk" fontWeight="700">Power</text>
                <text x={0} y={6} textAnchor="middle" fontSize={8} fill="#22d3ee" fontFamily="Space Grotesk" fontWeight="700">Desk</text>
              </motion.g>
            </svg>
          </motion.div>
        </div>

        {/* Right: Details */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-[clamp(2rem,3vw,2.75rem)] font-bold text-white mb-4"
          >
            The same model,{' '}
            <span className="text-gradient-cyan">every role</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base leading-relaxed mb-6"
          >
            Once the AI delivery pattern is proven with BA and PO, expanding to Dev, QA,
            Operations, and Strategy follows the same playbook — without starting from scratch.
          </motion.p>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-3"
          >
            {Object.entries(STATUS_CONFIG).map(([status, config]) => {
              const roles = ROLES.filter(r => r.status === status)
              return (
                <motion.div key={status} variants={staggerItem}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold border ${config.badge}`}>
                      {config.label}
                    </span>
                    <div className="h-px flex-1 bg-white/6" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {roles.map(role => (
                      <div
                        key={role.role}
                        className="px-3 py-1.5 rounded-lg border text-xs"
                        style={{
                          borderColor: role.color + (status === 'live' ? '40' : status === 'next' ? '25' : '15'),
                          background: role.color + (status === 'live' ? '12' : status === 'next' ? '08' : '05'),
                          color: status === 'live' ? role.color : status === 'next' ? role.color + 'aa' : '#4a7095',
                        }}
                      >
                        {role.label}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
