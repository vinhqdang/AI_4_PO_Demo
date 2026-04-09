import { describe, it, expect } from 'vitest'
import { IMPACT_METRICS, QUALITY_DATA, PRODUCTIVITY_DATA } from '../data/impactMetrics'

describe('impactMetrics', () => {
  describe('IMPACT_METRICS', () => {
    it('has exactly 4 metrics', () => {
      expect(IMPACT_METRICS).toHaveLength(4)
    })

    it('all metrics have positive values', () => {
      for (const m of IMPACT_METRICS) {
        expect(m.value).toBeGreaterThan(0)
      }
    })

    it('all metrics have a non-empty unit', () => {
      for (const m of IMPACT_METRICS) {
        expect(m.unit.trim().length).toBeGreaterThan(0)
      }
    })

    it('all metrics have a valid color', () => {
      const validColors = ['cyan', 'amber', 'emerald', 'violet']
      for (const m of IMPACT_METRICS) {
        expect(validColors).toContain(m.color)
      }
    })

    it('all metrics have a description of at least 20 chars', () => {
      for (const m of IMPACT_METRICS) {
        expect(m.description.length).toBeGreaterThanOrEqual(20)
      }
    })

    it('contains a cost reduction metric', () => {
      const costMetric = IMPACT_METRICS.find(m => m.label.toLowerCase().includes('cost'))
      expect(costMetric).toBeDefined()
      expect(costMetric!.value).toBeGreaterThan(0)
    })

    it('contains a speed/delivery metric', () => {
      const speedMetric = IMPACT_METRICS.find(m =>
        m.label.toLowerCase().includes('faster') || m.label.toLowerCase().includes('speed')
      )
      expect(speedMetric).toBeDefined()
    })
  })

  describe('QUALITY_DATA', () => {
    it('has at least 4 data points', () => {
      expect(QUALITY_DATA.length).toBeGreaterThanOrEqual(4)
    })

    it('issues decrease over time (ambiguities)', () => {
      const first = QUALITY_DATA[0].ambiguities
      const last = QUALITY_DATA[QUALITY_DATA.length - 1].ambiguities
      expect(last).toBeLessThan(first)
    })

    it('issues decrease over time (defects)', () => {
      const first = QUALITY_DATA[0].defects
      const last = QUALITY_DATA[QUALITY_DATA.length - 1].defects
      expect(last).toBeLessThan(first)
    })

    it('all values are positive numbers', () => {
      for (const d of QUALITY_DATA) {
        expect(d.ambiguities).toBeGreaterThan(0)
        expect(d.rework).toBeGreaterThan(0)
        expect(d.defects).toBeGreaterThan(0)
      }
    })
  })

  describe('PRODUCTIVITY_DATA', () => {
    it('has 5 phases', () => {
      expect(PRODUCTIVITY_DATA).toHaveLength(5)
    })

    it('aiAssisted effort is always less than human baseline', () => {
      for (const d of PRODUCTIVITY_DATA) {
        expect(d.aiAssisted).toBeLessThan(d.human)
      }
    })

    it('human baseline is always 100', () => {
      for (const d of PRODUCTIVITY_DATA) {
        expect(d.human).toBe(100)
      }
    })

    it('all phases have non-empty labels', () => {
      for (const d of PRODUCTIVITY_DATA) {
        expect(d.label.trim().length).toBeGreaterThan(0)
      }
    })
  })
})
