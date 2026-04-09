import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface SurfaceCardProps {
  children: ReactNode
  className?: string
  glow?: 'cyan' | 'amber' | 'emerald' | 'violet' | 'none'
  hover?: boolean
  onClick?: () => void
}

const glowStyles = {
  cyan: 'hover:border-cyan-500/40 hover:shadow-[0_0_30px_rgba(34,211,238,0.1)]',
  amber: 'hover:border-amber-500/40 hover:shadow-[0_0_30px_rgba(251,191,36,0.1)]',
  emerald: 'hover:border-emerald-500/40 hover:shadow-[0_0_30px_rgba(52,211,153,0.1)]',
  violet: 'hover:border-violet-500/40 hover:shadow-[0_0_30px_rgba(167,139,250,0.1)]',
  none: '',
}

export function SurfaceCard({
  children,
  className = '',
  glow = 'none',
  hover = false,
  onClick,
}: SurfaceCardProps) {
  return (
    <motion.div
      onClick={onClick}
      className={`
        rounded-xl border border-white/8
        bg-gradient-to-b from-white/5 to-transparent
        backdrop-blur-sm
        transition-all duration-300
        ${hover ? glowStyles[glow] : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  )
}
