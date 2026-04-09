import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Key } from 'lucide-react'
import type { SlideConfig } from '../../types/slides'

interface ProgressRailProps {
  currentIndex: number
  total: number
  currentSlide: SlideConfig
  onNext: () => void
  onPrev: () => void
  onOpenApiKey: () => void
  isFirst: boolean
  isLast: boolean
}

const accentColors = {
  cyan: 'bg-cyan-400',
  amber: 'bg-amber-400',
  emerald: 'bg-emerald-400',
  violet: 'bg-violet-400',
}

export function ProgressRail({
  currentIndex,
  total,
  currentSlide,
  onNext,
  onPrev,
  onOpenApiKey,
  isFirst,
  isLast,
}: ProgressRailProps) {
  const progress = (currentIndex / (total - 1)) * 100

  return (
    <div className="flex items-center gap-4 px-6 py-3 border-t border-white/6 bg-[#03071e]/80 backdrop-blur-sm">
      {/* Prev */}
      <button
        data-testid="prev-slide"
        onClick={onPrev}
        disabled={isFirst}
        className="text-slate-600 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronLeft size={18} />
      </button>

      {/* Progress bar */}
      <div className="flex-1 relative h-0.5 bg-white/8 rounded-full overflow-hidden">
        <motion.div
          className={`absolute inset-y-0 left-0 rounded-full ${accentColors[currentSlide.accentColor]}`}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      {/* Counter */}
      <div data-testid="slide-counter" className="flex items-center gap-2 text-xs text-slate-500 font-mono min-w-fit">
        <span className="text-white font-semibold">{String(currentIndex + 1).padStart(2, '0')}</span>
        <span>/</span>
        <span>{String(total).padStart(2, '0')}</span>
      </div>

      {/* API Key button */}
      <button
        data-testid="api-key-btn"
        onClick={onOpenApiKey}
        className="text-slate-600 hover:text-cyan-400 transition-colors"
        title="Configure Claude API key"
      >
        <Key size={14} />
      </button>

      {/* Next */}
      <button
        data-testid="next-slide"
        onClick={onNext}
        disabled={isLast}
        className="text-slate-600 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  )
}
