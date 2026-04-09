import { motion } from 'framer-motion'
import { staggerContainer, staggerItem } from '../../lib/animation'
import { Layers, GitBranch, Zap, Shield, BarChart3, Cpu } from 'lucide-react'

const POWERDESK_LAYERS = [
  {
    icon: Layers,
    title: 'Intelligent Intake',
    desc: 'AI-driven stakeholder interviews, requirement capture, and ambiguity detection',
    color: 'from-violet-500/20 to-violet-500/0',
    border: 'border-violet-500/30',
    iconColor: 'text-violet-400',
    delay: 0.1,
  },
  {
    icon: GitBranch,
    title: 'Automated Analysis',
    desc: 'Deep requirement analysis, dependency mapping, and structured documentation',
    color: 'from-cyan-500/20 to-cyan-500/0',
    border: 'border-cyan-500/30',
    iconColor: 'text-cyan-400',
    delay: 0.2,
  },
  {
    icon: Zap,
    title: 'AI Sprint Planning',
    desc: 'Intelligent backlog prioritization, capacity optimization, and risk flagging',
    color: 'from-amber-500/20 to-amber-500/0',
    border: 'border-amber-500/30',
    iconColor: 'text-amber-400',
    delay: 0.3,
  },
  {
    icon: Cpu,
    title: 'Code Generation',
    desc: 'Agentic coding workflows that translate requirements to working software',
    color: 'from-emerald-500/20 to-emerald-500/0',
    border: 'border-emerald-500/30',
    iconColor: 'text-emerald-400',
    delay: 0.4,
  },
  {
    icon: Shield,
    title: 'Quality & Testing',
    desc: 'AI-generated test cases, automated regression, and continuous quality gates',
    color: 'from-cyan-500/20 to-cyan-500/0',
    border: 'border-cyan-500/30',
    iconColor: 'text-cyan-400',
    delay: 0.5,
  },
  {
    icon: BarChart3,
    title: 'Insight & Optimization',
    desc: 'Real-time delivery metrics, retrospective intelligence, and process optimization',
    color: 'from-violet-500/20 to-violet-500/0',
    border: 'border-violet-500/30',
    iconColor: 'text-violet-400',
    delay: 0.6,
  },
]

export function Slide02Vision() {
  return (
    <div className="min-h-full flex flex-col justify-center p-12">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 mb-6"
      >
        <div className="h-px w-12 bg-violet-500/50" />
        <span className="text-xs text-violet-400 font-medium tracking-widest uppercase">
          SmartOSC PowerDesk
        </span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="font-display text-[clamp(2rem,3.5vw,3rem)] font-bold text-white mb-3"
      >
        AI embedded{' '}
        <span className="text-gradient-cyan">across every layer</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-slate-400 text-base mb-10 max-w-2xl"
      >
        PowerDesk is SmartOSC's structured AI delivery framework — not a single tool,
        but a coordinated system of AI agents embedded at every phase of your delivery lifecycle.
      </motion.p>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-3 gap-4"
      >
        {POWERDESK_LAYERS.map((layer) => {
          const Icon = layer.icon
          return (
            <motion.div
              key={layer.title}
              variants={staggerItem}
              className={`
                p-5 rounded-xl border bg-gradient-to-b
                ${layer.color} ${layer.border}
                hover:scale-[1.02] transition-transform duration-200
              `}
            >
              <div className={`w-8 h-8 rounded-lg bg-white/8 flex items-center justify-center mb-3`}>
                <Icon size={16} className={layer.iconColor} />
              </div>
              <h3 className="font-display font-semibold text-white text-sm mb-1.5">
                {layer.title}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">{layer.desc}</p>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Connecting visual */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="mt-8 flex items-center justify-center gap-2"
      >
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-violet-500/30" />
        <div className="px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10">
          <span className="text-xs text-violet-400 font-medium">Unified Delivery Intelligence</span>
        </div>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-violet-500/30" />
      </motion.div>
    </div>
  )
}
