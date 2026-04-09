import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Bot, CheckCircle } from 'lucide-react'

const TASKS = [
  { task: 'Requirement elicitation', humanBefore: 85, humanAfter: 15, label: 'BA interviews & workshops' },
  { task: 'Documentation writing', humanBefore: 95, humanAfter: 10, label: 'Specs, user stories, AC' },
  { task: 'Backlog prioritization', humanBefore: 90, humanAfter: 20, label: 'MoSCoW, story ranking' },
  { task: 'Sprint planning', humanBefore: 85, humanAfter: 25, label: 'Capacity, velocity, risks' },
  { task: 'Stakeholder review', humanBefore: 100, humanAfter: 70, label: 'Human judgment preserved' },
  { task: 'Quality sign-off', humanBefore: 100, humanAfter: 60, label: 'AI assists, human decides' },
]

export function Slide07OperatingModel() {
  const [showAfter, setShowAfter] = useState(false)

  return (
    <div className="min-h-full flex flex-col justify-center p-12">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 mb-6"
      >
        <div className="h-px w-12 bg-violet-500/50" />
        <span className="text-xs text-violet-400 font-medium tracking-widest uppercase">
          Operating Model Shift
        </span>
      </motion.div>

      <div className="grid grid-cols-2 gap-12 items-start">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-[clamp(2rem,3vw,2.75rem)] font-bold text-white mb-4"
          >
            From 100% human<br />
            to{' '}
            <span className="text-gradient-cyan">AI-led delivery</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base leading-relaxed mb-6"
          >
            The new model isn't about replacing people — it's about redirecting human expertise
            to where it creates the most value: judgment, creativity, and stakeholder relationships.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-3 mb-6"
          >
            <button
              onClick={() => setShowAfter(false)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                !showAfter
                  ? 'bg-white/12 text-white border border-white/20'
                  : 'text-slate-500 hover:text-white'
              }`}
            >
              Today (Human-led)
            </button>
            <div className="h-px flex-1 bg-white/10" />
            <button
              onClick={() => setShowAfter(true)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                showAfter
                  ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30'
                  : 'text-slate-500 hover:text-violet-400'
              }`}
            >
              With AI (AI-led)
            </button>
          </motion.div>

          {/* Role model cards */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-3"
          >
            {[
              {
                show: !showAfter,
                icon: User,
                label: 'Human-led',
                color: 'text-slate-400',
                bg: 'bg-white/6',
                border: 'border-white/12',
                points: [
                  'Manual requirement gathering (2-5 days)',
                  'Human-written documentation (error-prone)',
                  'Subjective backlog priority decisions',
                  'Resource-intensive sprint ceremonies',
                ],
              },
              {
                show: showAfter,
                icon: Bot,
                label: 'AI-led + Human Review',
                color: 'text-violet-400',
                bg: 'bg-violet-500/10',
                border: 'border-violet-500/25',
                points: [
                  'AI-driven elicitation (2-4 hours)',
                  'Auto-generated structured documentation',
                  'Data-driven priority with rationale',
                  'AI-prepared sprint plan, human review',
                ],
              },
            ].map(({ show, icon: Icon, label, color, bg, border, points }) =>
              show ? (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`p-4 rounded-xl border ${bg} ${border}`}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Icon size={14} className={color} />
                    <span className={`text-sm font-semibold ${color}`}>{label}</span>
                  </div>
                  <ul className="space-y-1.5">
                    {points.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-xs text-slate-400">
                        <CheckCircle size={11} className={`${color} mt-0.5 shrink-0`} />
                        {p}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ) : null
            )}
          </motion.div>
        </div>

        {/* Task breakdown chart */}
        <div>
          <div className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-4">
            Human effort required per task
          </div>
          <div className="space-y-3">
            {TASKS.map((task, i) => {
              const value = showAfter ? task.humanAfter : task.humanBefore
              const barColor = showAfter
                ? value > 50 ? 'bg-violet-500' : 'bg-violet-500/50'
                : 'bg-slate-500'

              return (
                <motion.div
                  key={task.task}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-slate-400">{task.task}</span>
                    <span className={`text-xs font-mono ${showAfter ? 'text-violet-400' : 'text-slate-500'}`}>
                      {value}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white/6 overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${barColor}`}
                      animate={{ width: `${value}%` }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
                    />
                  </div>
                  <div className="text-[10px] text-slate-600 mt-0.5">{task.label}</div>
                </motion.div>
              )
            })}
          </div>

          {showAfter && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 p-3 rounded-lg border border-violet-500/20 bg-violet-500/8"
            >
              <p className="text-xs text-violet-300 font-medium mb-1">The principle:</p>
              <p className="text-xs text-slate-400 leading-relaxed">
                AI takes the first 80% — humans own the final 20% that requires
                judgment, accountability, and stakeholder trust.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
