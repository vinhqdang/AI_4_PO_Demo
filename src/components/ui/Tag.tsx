import type { ReactNode } from 'react'

interface TagProps {
  children: ReactNode
  color?: 'cyan' | 'amber' | 'emerald' | 'violet' | 'red' | 'default'
  size?: 'sm' | 'xs'
}

const colorClasses = {
  cyan: 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30',
  amber: 'bg-amber-500/15 text-amber-400 border border-amber-500/30',
  emerald: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
  violet: 'bg-violet-500/15 text-violet-400 border border-violet-500/30',
  red: 'bg-red-500/15 text-red-400 border border-red-500/30',
  default: 'bg-white/8 text-slate-400 border border-white/15',
}

export function Tag({ children, color = 'default', size = 'sm' }: TagProps) {
  return (
    <span
      className={`
        inline-flex items-center font-medium rounded-md
        ${colorClasses[color]}
        ${size === 'xs' ? 'px-1.5 py-0.5 text-[10px]' : 'px-2 py-0.5 text-xs'}
      `}
    >
      {children}
    </span>
  )
}
