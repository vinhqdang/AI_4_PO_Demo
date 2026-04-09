import { useState, useCallback } from 'react'
import { SLIDES } from '../data/slides'

export function useSlideState() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const goTo = useCallback((index: number) => {
    if (index < 0 || index >= SLIDES.length) return
    setDirection(index > currentIndex ? 1 : -1)
    setCurrentIndex(index)
  }, [currentIndex])

  const next = useCallback(() => {
    if (currentIndex < SLIDES.length - 1) {
      setDirection(1)
      setCurrentIndex(i => i + 1)
    }
  }, [currentIndex])

  const prev = useCallback(() => {
    if (currentIndex > 0) {
      setDirection(-1)
      setCurrentIndex(i => i - 1)
    }
  }, [currentIndex])

  return {
    currentIndex,
    currentSlide: SLIDES[currentIndex],
    direction,
    total: SLIDES.length,
    isFirst: currentIndex === 0,
    isLast: currentIndex === SLIDES.length - 1,
    goTo,
    next,
    prev,
  }
}
