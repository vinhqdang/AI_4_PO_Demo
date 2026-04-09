import { useEffect } from 'react'
import { SLIDES } from '../data/slides'

interface Props {
  onNext: () => void
  onPrev: () => void
  onGoTo: (index: number) => void
  disabled?: boolean
}

export function useKeyboardNav({ onNext, onPrev, onGoTo, disabled }: Props) {
  useEffect(() => {
    if (disabled) return

    const handler = (e: KeyboardEvent) => {
      // Don't intercept when typing in an input
      const target = e.target as HTMLElement
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return

      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case ' ':
          e.preventDefault()
          onNext()
          break
        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault()
          onPrev()
          break
        case 'Home':
          e.preventDefault()
          onGoTo(0)
          break
        case 'End':
          e.preventDefault()
          onGoTo(SLIDES.length - 1)
          break
        default:
          // Number keys 1-9 for quick jump
          if (e.key >= '1' && e.key <= '9') {
            const idx = parseInt(e.key) - 1
            if (idx < SLIDES.length) {
              e.preventDefault()
              onGoTo(idx)
            }
          } else if (e.key === '0') {
            e.preventDefault()
            onGoTo(SLIDES.length - 1)
          }
          break
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onNext, onPrev, onGoTo, disabled])
}
