import { motion } from 'framer-motion'
import { staggerContainer, staggerItem } from '../../lib/animation'
import { ArrowRight, Mail, Globe, MessageSquare } from 'lucide-react'
import { Button } from '../ui/Button'

const NEXT_STEPS = [
  {
    step: '01',
    title: 'Discovery Workshop',
    desc: 'A half-day session to map your current BA/PO workflows and identify the highest-impact automation opportunities',
    color: 'text-cyan-400',
  },
  {
    step: '02',
    title: 'Pilot Sprint',
    desc: '2-week pilot with one real project, measuring cycle time, quality, and team satisfaction against your baseline',
    color: 'text-emerald-400',
  },
  {
    step: '03',
    title: 'Scale & Expand',
    desc: 'Proven playbook rolled out across teams with a full PowerDesk integration into your delivery toolchain',
    color: 'text-violet-400',
  },
]

export function Slide10Closing() {
  return (
    <div className="min-h-full flex flex-col justify-center p-12">
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-cyan-500/5 blur-3xl" />
      </div>

      <div className="relative">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center gap-2 mb-8"
        >
          <div className="h-px w-16 bg-cyan-500/30" />
          <span className="text-xs text-cyan-400 font-medium tracking-widest uppercase">
            Let's Begin
          </span>
          <div className="h-px w-16 bg-cyan-500/30" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[clamp(2.5rem,4.5vw,4.5rem)] font-bold text-center text-white mb-4"
        >
          Let's build this{' '}
          <span className="text-gradient-cyan">together</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="text-slate-400 text-lg text-center max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          SmartOSC is ready to help EY and LGE lead the AI-driven delivery transformation —
          starting with your highest-impact team within weeks, not months.
        </motion.p>

        {/* Next steps */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-3 gap-4 mb-10 max-w-3xl mx-auto"
        >
          {NEXT_STEPS.map((step) => (
            <motion.div
              key={step.step}
              variants={staggerItem}
              className="p-5 rounded-xl border border-white/8 bg-white/3 text-center"
            >
              <div className={`font-display font-bold text-3xl ${step.color} mb-2`}>{step.step}</div>
              <div className="text-sm font-display font-semibold text-white mb-2">{step.title}</div>
              <p className="text-xs text-slate-500 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col items-center gap-6"
        >
          <Button variant="primary" size="lg">
            Schedule Discovery Workshop
            <ArrowRight size={16} />
          </Button>

          {/* Contact */}
          <div className="flex items-center gap-8 text-xs text-slate-500">
            <a href="mailto:ai@smartosc.com" className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
              <Mail size={13} />
              ai@smartosc.com
            </a>
            <span className="text-slate-700">·</span>
            <a href="https://smartosc.com" className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
              <Globe size={13} />
              smartosc.com
            </a>
            <span className="text-slate-700">·</span>
            <div className="flex items-center gap-2">
              <MessageSquare size={13} />
              Slack Connect available
            </div>
          </div>
        </motion.div>

        {/* SmartOSC brand */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-0 right-0 flex items-center gap-2"
        >
          <div className="w-5 h-5 rounded-md bg-gradient-to-br from-cyan-400 to-violet-500" />
          <span className="text-xs font-display font-semibold text-slate-600">SmartOSC</span>
        </motion.div>
      </div>
    </div>
  )
}
