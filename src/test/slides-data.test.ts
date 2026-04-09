import { describe, it, expect } from 'vitest'
import { SLIDES } from '../data/slides'

describe('slides data', () => {
  it('contains exactly 10 slides', () => {
    expect(SLIDES).toHaveLength(10)
  })

  it('has sequential 0-based indices', () => {
    SLIDES.forEach((slide, i) => {
      expect(slide.index).toBe(i)
    })
  })

  it('has unique ids', () => {
    const ids = SLIDES.map(s => s.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('has unique titles', () => {
    const titles = SLIDES.map(s => s.title)
    expect(new Set(titles).size).toBe(titles.length)
  })

  it('marks exactly 2 slides as live demos', () => {
    const demoSlides = SLIDES.filter(s => s.hasLiveDemo)
    expect(demoSlides).toHaveLength(2)
  })

  it('live demo slides are BA (index 4) and PO (index 5)', () => {
    const demoIndices = SLIDES.filter(s => s.hasLiveDemo).map(s => s.index)
    expect(demoIndices).toEqual([4, 5])
  })

  it('all slides have a valid accent color', () => {
    const validColors = ['cyan', 'amber', 'emerald', 'violet']
    SLIDES.forEach(slide => {
      expect(validColors).toContain(slide.accentColor)
    })
  })

  it('all slides have non-empty title and subtitle', () => {
    SLIDES.forEach(slide => {
      expect(slide.title.trim().length).toBeGreaterThan(0)
      expect(slide.subtitle.trim().length).toBeGreaterThan(0)
    })
  })

  it('first slide is context and last slide is closing', () => {
    expect(SLIDES[0].id).toBe('context')
    expect(SLIDES[SLIDES.length - 1].id).toBe('closing')
  })
})
