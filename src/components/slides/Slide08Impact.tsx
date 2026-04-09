import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts'
import { IMPACT_METRICS, QUALITY_DATA, PRODUCTIVITY_DATA } from '../../data/impactMetrics'
import { MetricCounter } from '../ui/MetricCounter'

const ACCENT_COLORS = {
  cyan: '#22d3ee',
  amber: '#fbbf24',
  emerald: '#34d399',
  violet: '#a78bfa',
}

const METRIC_CARD_STYLES: Record<string, { border: string; bg: string; text: string }> = {
  cyan: { border: 'border-cyan-500/25', bg: 'bg-cyan-500/10', text: 'text-cyan-400' },
  amber: { border: 'border-amber-500/25', bg: 'bg-amber-500/10', text: 'text-amber-400' },
  emerald: { border: 'border-emerald-500/25', bg: 'bg-emerald-500/10', text: 'text-emerald-400' },
  violet: { border: 'border-violet-500/25', bg: 'bg-violet-500/10', text: 'text-violet-400' },
}

export function Slide08Impact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <div className="min-h-full flex flex-col justify-center p-12" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 mb-6"
      >
        <div className="h-px w-12 bg-amber-500/50" />
        <span className="text-xs text-amber-400 font-medium tracking-widest uppercase">
          Business Impact
        </span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="font-display text-[clamp(2rem,3vw,2.5rem)] font-bold text-white mb-2"
      >
        Measurable gains from day one
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-slate-400 text-sm mb-8"
      >
        Based on SmartOSC deployments across enterprise software delivery teams
      </motion.p>

      {/* Hero metrics */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {IMPACT_METRICS.map((metric, i) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 + i * 0.1 }}
            className={`p-5 rounded-xl border ${METRIC_CARD_STYLES[metric.color].border} ${METRIC_CARD_STYLES[metric.color].bg}`}
          >
            <div className={`font-display font-bold text-4xl ${METRIC_CARD_STYLES[metric.color].text} mb-1`}>
              {isInView && (
                <MetricCounter value={metric.value} unit={metric.unit} />
              )}
            </div>
            <div className="text-sm font-semibold text-white mb-2">{metric.label}</div>
            <p className="text-xs text-slate-500 leading-relaxed">{metric.description}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-6">
        {/* Quality over time */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="p-5 rounded-xl border border-white/8 bg-white/3"
        >
          <div className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-4">
            Quality Issues Over Time
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <AreaChart data={QUALITY_DATA} margin={{ top: 0, right: 0, left: -30, bottom: 0 }}>
              <defs>
                <linearGradient id="ambiguityGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="defectGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fontSize: 9, fill: '#4a7095' }} />
              <YAxis tick={{ fontSize: 9, fill: '#4a7095' }} />
              <Tooltip
                contentStyle={{ background: '#0a1628', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 11 }}
                labelStyle={{ color: '#7ea8c9' }}
              />
              <Area type="monotone" dataKey="ambiguities" stroke="#f59e0b" fill="url(#ambiguityGrad)" strokeWidth={2} name="Ambiguities" />
              <Area type="monotone" dataKey="defects" stroke="#22d3ee" fill="url(#defectGrad)" strokeWidth={2} name="Defects" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Productivity */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="p-5 rounded-xl border border-white/8 bg-white/3"
        >
          <div className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-4">
            Human Effort Required (% of baseline)
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <BarChart data={PRODUCTIVITY_DATA} margin={{ top: 0, right: 0, left: -30, bottom: 0 }}>
              <XAxis dataKey="label" tick={{ fontSize: 9, fill: '#4a7095' }} />
              <YAxis tick={{ fontSize: 9, fill: '#4a7095' }} />
              <Tooltip
                contentStyle={{ background: '#0a1628', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 11 }}
                labelStyle={{ color: '#7ea8c9' }}
              />
              <Bar dataKey="human" name="Without AI" radius={[4,4,0,0]}>
                {PRODUCTIVITY_DATA.map((_, i) => (
                  <Cell key={i} fill="rgba(255,255,255,0.1)" />
                ))}
              </Bar>
              <Bar dataKey="aiAssisted" name="With AI" radius={[4,4,0,0]}>
                {PRODUCTIVITY_DATA.map((_, i) => (
                  <Cell key={i} fill={ACCENT_COLORS.emerald} fillOpacity={0.8} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  )
}
