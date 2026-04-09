import { motion } from 'framer-motion'
import { staggerContainer, staggerItem } from '../../lib/animation'
import { TrendingUp, Users, Bot, ArrowRight } from 'lucide-react'

const SHIFTS = [
  {
    from: 'Manual requirement gathering (days)',
    to: 'AI-accelerated elicitation (hours)',
  },
  {
    from: 'Human-written specifications (error-prone)',
    to: 'AI-structured, validated documentation',
  },
  {
    from: 'Subjective backlog prioritization',
    to: 'Data-driven, AI-ranked priorities',
  },
  {
    from: '100% human sprint planning',
    to: 'AI-optimized capacity allocation',
  },
]

export function Slide01Context() {
  return (
    <div className="min-h-full flex flex-col justify-center p-12">
      {/* Top label */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-2 mb-8"
      >
        <div className="h-px w-12 bg-cyan-500/50" />
        <span className="text-xs text-cyan-400 font-medium tracking-widest uppercase">
          The Inflection Point
        </span>
      </motion.div>

      <div className="grid grid-cols-2 gap-16 items-start">
        {/* Left: Headline */}
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(2.5rem,4vw,4rem)] font-bold leading-[1.05] text-white mb-6"
          >
            Software delivery is{' '}
            <span className="text-gradient-cyan">being rewritten</span>{' '}
            by AI
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-slate-400 text-lg leading-relaxed mb-8"
          >
            The shift from human-driven to AI-driven delivery isn't coming —
            it's already here. Organizations that move first will define the
            new competitive baseline.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex gap-8"
          >
            {[
              { icon: TrendingUp, value: '3x', label: 'Faster delivery', color: 'text-cyan-400' },
              { icon: Users, value: '40%', label: 'Cost reduction', color: 'text-amber-400' },
              { icon: Bot, value: '60%', label: 'Fewer defects', color: 'text-emerald-400' },
            ].map(({ icon: Icon, value, label, color }) => (
              <div key={label} className="text-center">
                <Icon size={16} className={`${color} mx-auto mb-1`} />
                <div className={`font-display font-bold text-2xl ${color}`}>{value}</div>
                <div className="text-xs text-slate-500">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Shift cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-3"
        >
          <motion.p variants={staggerItem} className="text-xs text-slate-600 uppercase tracking-widest mb-4">
            What's changing
          </motion.p>
          {SHIFTS.map((shift, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              className="flex items-center gap-3 p-4 rounded-xl border border-white/6 bg-gradient-to-r from-white/4 to-transparent"
            >
              <div className="flex-1">
                <div className="text-xs text-slate-500 line-through">{shift.from}</div>
              </div>
              <ArrowRight size={14} className="text-cyan-500/50 flex-shrink-0" />
              <div className="flex-1">
                <div className="text-xs text-cyan-300">{shift.to}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom illustration: Human → AI continuum */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="mt-12 flex items-center gap-4"
      >
        <span className="text-xs text-slate-600">Today: Human-led</span>
        <div className="flex-1 h-1 bg-gradient-to-r from-slate-700 via-cyan-500 to-cyan-400 rounded-full relative">
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]"
            animate={{ left: ['15%', '75%', '15%'] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
        <span className="text-xs text-cyan-400">Tomorrow: AI-led</span>
      </motion.div>
    </div>
  )
}
