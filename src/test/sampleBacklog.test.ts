import { describe, it, expect } from 'vitest'
import { SAMPLE_BACKLOG } from '../data/sampleBacklog'

describe('sampleBacklog', () => {
  it('contains 10 items', () => {
    expect(SAMPLE_BACKLOG).toHaveLength(10)
  })

  it('all items have unique ids', () => {
    const ids = SAMPLE_BACKLOG.map(i => i.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('ids follow the bl-NNN format', () => {
    for (const item of SAMPLE_BACKLOG) {
      expect(item.id).toMatch(/^bl-\d{3}$/)
    }
  })

  it('all items have a non-empty title', () => {
    for (const item of SAMPLE_BACKLOG) {
      expect(item.title.trim().length).toBeGreaterThan(0)
    }
  })

  it('all items have positive story point estimates', () => {
    for (const item of SAMPLE_BACKLOG) {
      expect(item.estimatedPoints).toBeGreaterThan(0)
    }
  })

  it('all items have at least one tag', () => {
    for (const item of SAMPLE_BACKLOG) {
      expect(item.tags.length).toBeGreaterThan(0)
    }
  })

  it('total points are reasonable (between 60 and 120)', () => {
    const total = SAMPLE_BACKLOG.reduce((sum, i) => sum + i.estimatedPoints, 0)
    expect(total).toBeGreaterThanOrEqual(60)
    expect(total).toBeLessThanOrEqual(120)
  })

  it('no item has currentPriority or aiRationale pre-set (clean state)', () => {
    for (const item of SAMPLE_BACKLOG) {
      expect(item.currentPriority).toBeUndefined()
      expect(item.aiRationale).toBeUndefined()
    }
  })

  it('ids are sequential starting from bl-001', () => {
    const sorted = [...SAMPLE_BACKLOG].sort((a, b) => a.id.localeCompare(b.id))
    sorted.forEach((item, i) => {
      expect(item.id).toBe(`bl-${String(i + 1).padStart(3, '0')}`)
    })
  })
})
