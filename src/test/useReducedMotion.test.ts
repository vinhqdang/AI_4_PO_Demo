import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useReducedMotion } from '../hooks/useReducedMotion'

function installMatchMedia(matches: boolean) {
  const listeners: Array<(e: { matches: boolean }) => void> = []
  const mock = {
    matches,
    addEventListener: vi.fn((_: string, fn: (e: { matches: boolean }) => void) => {
      listeners.push(fn)
    }),
    removeEventListener: vi.fn(),
    _trigger: (newMatches: boolean) => {
      listeners.forEach(fn => fn({ matches: newMatches }))
    },
  }
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: vi.fn(() => mock),
  })
  return mock
}

describe('useReducedMotion', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns false when prefers-reduced-motion is not set', () => {
    installMatchMedia(false)
    const { result } = renderHook(() => useReducedMotion())
    expect(result.current).toBe(false)
  })

  it('returns true when prefers-reduced-motion: reduce is active', () => {
    installMatchMedia(true)
    const { result } = renderHook(() => useReducedMotion())
    expect(result.current).toBe(true)
  })

  it('updates when media query changes to reduced', () => {
    const mock = installMatchMedia(false)
    const { result } = renderHook(() => useReducedMotion())
    expect(result.current).toBe(false)
    act(() => mock._trigger(true))
    expect(result.current).toBe(true)
  })

  it('updates when media query changes back to no-preference', () => {
    const mock = installMatchMedia(true)
    const { result } = renderHook(() => useReducedMotion())
    expect(result.current).toBe(true)
    act(() => mock._trigger(false))
    expect(result.current).toBe(false)
  })

  it('removes event listener on unmount', () => {
    const mock = installMatchMedia(false)
    const { unmount } = renderHook(() => useReducedMotion())
    unmount()
    expect(mock.removeEventListener).toHaveBeenCalledOnce()
  })
})
