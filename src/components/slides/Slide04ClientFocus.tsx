import { motion } from 'framer-motion'
import { staggerContainer, staggerItem } from '../../lib/animation'
import { Target, CheckCircle2, ArrowRight } from 'lucide-react'

const BA_BENEFITS = [
  'Automated requirement elicitation from free-text stakeholder input',
  'Ambiguity detection before development begins',
  'Structured user story generation with acceptance criteria',
  'Cross-requirement dependency mapping',
  'Compliance and regulatory flag detection',
]

const PO_BENEFITS = [
  'AI-driven MoSCoW prioritization with business value rationale',
  'Capacity-aware sprint planning with risk flags',
  'Automated refinement meeting preparation',
  'Real-time backlog health scoring',
  'Stakeholder impact analysis for priority changes',
]

export function Slide04ClientFocus() {
  return (
    <div className="min-h-full flex flex-col justify-center p-12">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 mb-6"
      >
        <div className="h-px w-12 bg-amber-500/50" />
        <span className="text-xs text-amber-400 font-medium tracking-widest uppercase">
          Your AI Opportunity
        </span>
      </motion.div>

      <div className="grid grid-cols-2 gap-12 items-start">
        {/* Left: Context */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-[clamp(2rem,3vw,2.75rem)] font-bold text-white mb-4"
          >
            High-impact entry points for{' '}
            <span className="text-gradient-amber">EY & LGE</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base leading-relaxed mb-8"
          >
            While AI can transform the entire delivery lifecycle, we've identified
            <strong className="text-white"> BA and PO as the highest-ROI entry points</strong> for
            your context — maximum impact, minimum disruption to existing workflows.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="p-5 rounded-xl border border-amber-500/20 bg-amber-500/8"
          >
            <div className="flex items-center gap-2 mb-3">
              <Target size={14} className="text-amber-400" />
              <span className="text-sm font-semibold text-amber-300">Why BA and PO first?</span>
            </div>
            <ul className="space-y-2">
              {[
                'Upstream impact multiplies across all downstream phases',
                'High repetition = high automation ROI',
                'No code changes required to existing systems',
                'Measurable ROI visible within first sprint cycle',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2 text-xs text-slate-400">
                  <ArrowRight size={12} className="text-amber-500/60 mt-0.5 shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Right: Two pillars */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-4"
        >
          {/* BA Pillar */}
          <motion.div
            variants={staggerItem}
            className="p-5 rounded-xl border border-cyan-500/25 bg-gradient-to-b from-cyan-500/10 to-transparent"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center">
                <span className="text-xs font-bold text-cyan-400">BA</span>
              </div>
              <div>
                <div className="text-sm font-display font-semibold text-white">Business Analyst</div>
                <div className="text-xs text-cyan-500">Requirement Intelligence</div>
              </div>
            </div>
            <ul className="space-y-2">
              {BA_BENEFITS.map((b) => (
                <li key={b} className="flex items-start gap-2 text-xs text-slate-400">
                  <CheckCircle2 size={11} className="text-cyan-500 mt-0.5 shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* PO Pillar */}
          <motion.div
            variants={staggerItem}
            className="p-5 rounded-xl border border-emerald-500/25 bg-gradient-to-b from-emerald-500/10 to-transparent"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                <span className="text-xs font-bold text-emerald-400">PO</span>
              </div>
              <div>
                <div className="text-sm font-display font-semibold text-white">Product Owner</div>
                <div className="text-xs text-emerald-500">Backlog Intelligence</div>
              </div>
            </div>
            <ul className="space-y-2">
              {PO_BENEFITS.map((b) => (
                <li key={b} className="flex items-start gap-2 text-xs text-slate-400">
                  <CheckCircle2 size={11} className="text-emerald-500 mt-0.5 shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
