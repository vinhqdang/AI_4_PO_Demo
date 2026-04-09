import { describe, it, expect, vi } from 'vitest'
import { renderHook } from '@testing-library/react'
import { useKeyboardNav } from '../hooks/useKeyboardNav'
import { SLIDES } from '../data/slides'

function fireKey(key: string, target: EventTarget = window) {
  target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }))
}

describe('useKeyboardNav', () => {
  it('calls onNext for ArrowRight', () => {
    const onNext = vi.fn()
    renderHook(() => useKeyboardNav({ onNext, onPrev: vi.fn(), onGoTo: vi.fn() }))
    fireKey('ArrowRight')
    expect(onNext).toHaveBeenCalledOnce()
  })

  it('calls onNext for ArrowDown', () => {
    const onNext = vi.fn()
    renderHook(() => useKeyboardNav({ onNext, onPrev: vi.fn(), onGoTo: vi.fn() }))
    fireKey('ArrowDown')
    expect(onNext).toHaveBeenCalledOnce()
  })

  it('calls onNext for Space', () => {
    const onNext = vi.fn()
    renderHook(() => useKeyboardNav({ onNext, onPrev: vi.fn(), onGoTo: vi.fn() }))
    fireKey(' ')
    expect(onNext).toHaveBeenCalledOnce()
  })

  it('calls onPrev for ArrowLeft', () => {
    const onPrev = vi.fn()
    renderHook(() => useKeyboardNav({ onNext: vi.fn(), onPrev, onGoTo: vi.fn() }))
    fireKey('ArrowLeft')
    expect(onPrev).toHaveBeenCalledOnce()
  })

  it('calls onPrev for ArrowUp', () => {
    const onPrev = vi.fn()
    renderHook(() => useKeyboardNav({ onNext: vi.fn(), onPrev, onGoTo: vi.fn() }))
    fireKey('ArrowUp')
    expect(onPrev).toHaveBeenCalledOnce()
  })

  it('calls onGoTo(0) for Home key', () => {
    const onGoTo = vi.fn()
    renderHook(() => useKeyboardNav({ onNext: vi.fn(), onPrev: vi.fn(), onGoTo }))
    fireKey('Home')
    expect(onGoTo).toHaveBeenCalledWith(0)
  })

  it('calls onGoTo(last) for End key', () => {
    const onGoTo = vi.fn()
    renderHook(() => useKeyboardNav({ onNext: vi.fn(), onPrev: vi.fn(), onGoTo }))
    fireKey('End')
    expect(onGoTo).toHaveBeenCalledWith(SLIDES.length - 1)
  })

  it('calls onGoTo(0) for key "1"', () => {
    const onGoTo = vi.fn()
    renderHook(() => useKeyboardNav({ onNext: vi.fn(), onPrev: vi.fn(), onGoTo }))
    fireKey('1')
    expect(onGoTo).toHaveBeenCalledWith(0)
  })

  it('calls onGoTo(4) for key "5"', () => {
    const onGoTo = vi.fn()
    renderHook(() => useKeyboardNav({ onNext: vi.fn(), onPrev: vi.fn(), onGoTo }))
    fireKey('5')
    expect(onGoTo).toHaveBeenCalledWith(4)
  })

  it('calls onGoTo(last) for key "0"', () => {
    const onGoTo = vi.fn()
    renderHook(() => useKeyboardNav({ onNext: vi.fn(), onPrev: vi.fn(), onGoTo }))
    fireKey('0')
    expect(onGoTo).toHaveBeenCalledWith(SLIDES.length - 1)
  })

  it('does not call any handler when disabled', () => {
    const onNext = vi.fn()
    const onPrev = vi.fn()
    renderHook(() =>
      useKeyboardNav({ onNext, onPrev, onGoTo: vi.fn(), disabled: true })
    )
    fireKey('ArrowRight')
    fireKey('ArrowLeft')
    expect(onNext).not.toHaveBeenCalled()
    expect(onPrev).not.toHaveBeenCalled()
  })

  it('does not call handlers when event target is an input', () => {
    const onNext = vi.fn()
    renderHook(() => useKeyboardNav({ onNext, onPrev: vi.fn(), onGoTo: vi.fn() }))
    const input = document.createElement('input')
    document.body.appendChild(input)
    fireKey('ArrowRight', input)
    expect(onNext).not.toHaveBeenCalled()
    document.body.removeChild(input)
  })

  it('does not call handlers when event target is a textarea', () => {
    const onNext = vi.fn()
    renderHook(() => useKeyboardNav({ onNext, onPrev: vi.fn(), onGoTo: vi.fn() }))
    const textarea = document.createElement('textarea')
    document.body.appendChild(textarea)
    fireKey('ArrowRight', textarea)
    expect(onNext).not.toHaveBeenCalled()
    document.body.removeChild(textarea)
  })

  it('removes event listener on unmount', () => {
    const onNext = vi.fn()
    const { unmount } = renderHook(() =>
      useKeyboardNav({ onNext, onPrev: vi.fn(), onGoTo: vi.fn() })
    )
    unmount()
    fireKey('ArrowRight')
    expect(onNext).not.toHaveBeenCalled()
  })
})
