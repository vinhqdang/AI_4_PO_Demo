import { describe, it, expect } from 'vitest'
import { SAMPLE_PROMPTS, BA_SYSTEM_PROMPT } from '../data/samplePrompts'

describe('samplePrompts', () => {
  describe('SAMPLE_PROMPTS', () => {
    it('has at least 3 prompts', () => {
      expect(SAMPLE_PROMPTS.length).toBeGreaterThanOrEqual(3)
    })

    it('all prompts have a non-empty label', () => {
      for (const p of SAMPLE_PROMPTS) {
        expect(p.label.trim().length).toBeGreaterThan(0)
      }
    })

    it('all prompts have a non-empty text of at least 20 chars', () => {
      for (const p of SAMPLE_PROMPTS) {
        expect(p.text.trim().length).toBeGreaterThanOrEqual(20)
      }
    })

    it('all prompt labels are unique', () => {
      const labels = SAMPLE_PROMPTS.map(p => p.label)
      expect(new Set(labels).size).toBe(labels.length)
    })

    it('prompts describe realistic stakeholder requirements (contain common words)', () => {
      const combined = SAMPLE_PROMPTS.map(p => p.text.toLowerCase()).join(' ')
      // Should contain at least one of these common BA terms
      const hasBaTerms = ['user', 'need', 'want', 'report', 'feature', 'data'].some(
        term => combined.includes(term)
      )
      expect(hasBaTerms).toBe(true)
    })
  })

  describe('BA_SYSTEM_PROMPT', () => {
    it('is a non-empty string', () => {
      expect(typeof BA_SYSTEM_PROMPT).toBe('string')
      expect(BA_SYSTEM_PROMPT.length).toBeGreaterThan(100)
    })

    it('mentions Business Analyst', () => {
      expect(BA_SYSTEM_PROMPT).toContain('Business Analyst')
    })

    it('instructs to produce user stories', () => {
      expect(BA_SYSTEM_PROMPT.toLowerCase()).toContain('user stor')
    })

    it('instructs to produce acceptance criteria', () => {
      expect(BA_SYSTEM_PROMPT.toLowerCase()).toContain('acceptance criteria')
    })

    it('instructs to identify ambiguities', () => {
      expect(BA_SYSTEM_PROMPT.toLowerCase()).toContain('ambiguit')
    })
  })
})
