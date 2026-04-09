import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  className?: string
  type?: 'button' | 'submit'
  'data-testid'?: string
}

const variantClasses = {
  primary: 'bg-cyan-500 hover:bg-cyan-400 text-navy-950 font-semibold border border-cyan-400',
  secondary: 'bg-transparent border border-cyan-500/40 text-cyan-400 hover:border-cyan-400 hover:bg-cyan-500/10',
  ghost: 'bg-transparent border border-transparent text-slate-400 hover:text-cyan-400 hover:bg-white/5',
}

const sizeClasses = {
  sm: 'px-3 py-1.5 text-xs rounded-md',
  md: 'px-5 py-2.5 text-sm rounded-lg',
  lg: 'px-7 py-3.5 text-base rounded-xl',
}

export function Button({
  children,
  onClick,
  variant = 'secondary',
  size = 'md',
  disabled,
  className = '',
  type = 'button',
  'data-testid': testId,
}: ButtonProps) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      data-testid={testId}
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.97 }}
      className={`
        inline-flex items-center gap-2 cursor-pointer
        transition-all duration-150
        disabled:opacity-40 disabled:cursor-not-allowed
        font-body
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${className}
      `}
    >
      {children}
    </motion.button>
  )
}
