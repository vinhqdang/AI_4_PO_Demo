import { motion } from 'framer-motion'
import { SLIDES } from '../../data/slides'
import type { SlideConfig } from '../../types/slides'

interface SidebarProps {
  currentIndex: number
  onGoTo: (index: number) => void
}

const accentDotColors = {
  cyan: 'bg-cyan-400',
  amber: 'bg-amber-400',
  emerald: 'bg-emerald-400',
  violet: 'bg-violet-400',
}

function SlideNavItem({
  slide,
  isActive,
  isPast,
  onGoTo,
}: {
  slide: SlideConfig
  isActive: boolean
  isPast: boolean
  onGoTo: () => void
}) {
  return (
    <button
      onClick={onGoTo}
      className={`
        group w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg
        transition-all duration-200
        ${isActive ? 'bg-white/8' : 'hover:bg-white/4'}
      `}
    >
      {/* Dot */}
      <div className="relative flex-shrink-0 w-5 flex items-center justify-center">
        <div
          className={`
            w-2 h-2 rounded-full transition-all duration-300
            ${isActive
              ? accentDotColors[slide.accentColor] + ' shadow-[0_0_8px_currentColor]'
              : isPast
                ? 'bg-slate-600'
                : 'bg-slate-700 group-hover:bg-slate-500'
            }
          `}
        />
        {isActive && (
          <motion.div
            layoutId="sidebar-active"
            className={`absolute inset-0 rounded-full ${accentDotColors[slide.accentColor]} opacity-20 scale-150`}
          />
        )}
      </div>

      {/* Label */}
      <div className="min-w-0 flex-1">
        <div
          className={`text-xs font-medium truncate transition-colors duration-200
          ${isActive ? 'text-white' : isPast ? 'text-slate-500' : 'text-slate-600 group-hover:text-slate-400'}
        `}
        >
          {slide.title}
        </div>
        {slide.hasLiveDemo && (
          <div className="flex items-center gap-1 mt-0.5">
            <div className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-[9px] text-cyan-500 font-medium">LIVE DEMO</span>
          </div>
        )}
      </div>

      {/* Number */}
      <span className={`text-[10px] flex-shrink-0 transition-colors
        ${isActive ? 'text-slate-400' : 'text-slate-700'}`}>
        {String(slide.index + 1).padStart(2, '0')}
      </span>
    </button>
  )
}

export function Sidebar({ currentIndex, onGoTo }: SidebarProps) {
  return (
    <div className="flex flex-col h-full py-6 px-2">
      {/* Brand */}
      <div className="px-3 mb-8">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center">
            <span className="text-[9px] font-black text-white">S</span>
          </div>
          <span className="text-xs font-display font-semibold text-white/70 tracking-wide">
            SmartOSC
          </span>
        </div>
        <p className="text-[10px] text-slate-600 mt-1 pl-8">AI for BA/PO</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-0.5 overflow-y-auto no-scrollbar">
        {SLIDES.map((slide) => (
          <SlideNavItem
            key={slide.id}
            slide={slide}
            isActive={slide.index === currentIndex}
            isPast={slide.index < currentIndex}
            onGoTo={() => onGoTo(slide.index)}
          />
        ))}
      </nav>

      {/* Bottom hint */}
      <div className="px-3 pt-4 border-t border-white/6">
        <div className="flex items-center gap-2 text-[10px] text-slate-700">
          <kbd className="px-1.5 py-0.5 rounded bg-white/6 border border-white/10 font-mono">←→</kbd>
          <span>navigate</span>
        </div>
      </div>
    </div>
  )
}
