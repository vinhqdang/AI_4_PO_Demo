import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useSlideState } from '../hooks/useSlideState'
import { SLIDES } from '../data/slides'

describe('useSlideState', () => {
  it('starts at index 0', () => {
    const { result } = renderHook(() => useSlideState())
    expect(result.current.currentIndex).toBe(0)
  })

  it('exposes the first slide as currentSlide', () => {
    const { result } = renderHook(() => useSlideState())
    expect(result.current.currentSlide).toEqual(SLIDES[0])
  })

  it('reports isFirst = true at index 0', () => {
    const { result } = renderHook(() => useSlideState())
    expect(result.current.isFirst).toBe(true)
  })

  it('reports isLast = false at index 0', () => {
    const { result } = renderHook(() => useSlideState())
    expect(result.current.isLast).toBe(false)
  })

  it('reports total = number of slides', () => {
    const { result } = renderHook(() => useSlideState())
    expect(result.current.total).toBe(SLIDES.length)
  })

  describe('next()', () => {
    it('advances to index 1', () => {
      const { result } = renderHook(() => useSlideState())
      act(() => result.current.next())
      expect(result.current.currentIndex).toBe(1)
    })

    it('sets direction to 1 (forward)', () => {
      const { result } = renderHook(() => useSlideState())
      act(() => result.current.next())
      expect(result.current.direction).toBe(1)
    })

    it('does not advance past the last slide', () => {
      const { result } = renderHook(() => useSlideState())
      act(() => result.current.goTo(SLIDES.length - 1))
      act(() => result.current.next())
      expect(result.current.currentIndex).toBe(SLIDES.length - 1)
    })

    it('reports isLast = true on last slide', () => {
      const { result } = renderHook(() => useSlideState())
      act(() => result.current.goTo(SLIDES.length - 1))
      expect(result.current.isLast).toBe(true)
    })
  })

  describe('prev()', () => {
    it('goes back one slide', () => {
      const { result } = renderHook(() => useSlideState())
      act(() => result.current.goTo(3))
      act(() => result.current.prev())
      expect(result.current.currentIndex).toBe(2)
    })

    it('sets direction to -1 (backward)', () => {
      const { result } = renderHook(() => useSlideState())
      act(() => result.current.goTo(3))
      act(() => result.current.prev())
      expect(result.current.direction).toBe(-1)
    })

    it('does not go before index 0', () => {
      const { result } = renderHook(() => useSlideState())
      act(() => result.current.prev())
      expect(result.current.currentIndex).toBe(0)
    })
  })

  describe('goTo()', () => {
    it('jumps to any valid index', () => {
      const { result } = renderHook(() => useSlideState())
      act(() => result.current.goTo(7))
      expect(result.current.currentIndex).toBe(7)
      expect(result.current.currentSlide).toEqual(SLIDES[7])
    })

    it('sets forward direction when jumping ahead', () => {
      const { result } = renderHook(() => useSlideState())
      act(() => result.current.goTo(5))
      expect(result.current.direction).toBe(1)
    })

    it('sets backward direction when jumping back', () => {
      const { result } = renderHook(() => useSlideState())
      act(() => result.current.goTo(8))
      act(() => result.current.goTo(2))
      expect(result.current.direction).toBe(-1)
    })

    it('ignores out-of-bounds indices (negative)', () => {
      const { result } = renderHook(() => useSlideState())
      act(() => result.current.goTo(-1))
      expect(result.current.currentIndex).toBe(0)
    })

    it('ignores out-of-bounds indices (too large)', () => {
      const { result } = renderHook(() => useSlideState())
      act(() => result.current.goTo(SLIDES.length))
      expect(result.current.currentIndex).toBe(0)
    })
  })

  describe('isFirst / isLast', () => {
    it('isFirst = false when not on first slide', () => {
      const { result } = renderHook(() => useSlideState())
      act(() => result.current.next())
      expect(result.current.isFirst).toBe(false)
    })

    it('isLast = true only on last slide', () => {
      const { result } = renderHook(() => useSlideState())
      act(() => result.current.goTo(SLIDES.length - 2))
      expect(result.current.isLast).toBe(false)
      act(() => result.current.next())
      expect(result.current.isLast).toBe(true)
    })
  })
})
