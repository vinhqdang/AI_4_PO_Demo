import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import {
  BA_MOCK_RESPONSE,
  PO_MOCK_RESPONSE,
  streamMockBAResponse,
  streamMockPOResponse,
} from '../lib/mockResponses'

describe('mockResponses', () => {
  describe('BA_MOCK_RESPONSE', () => {
    it('is a non-empty string', () => {
      expect(typeof BA_MOCK_RESPONSE).toBe('string')
      expect(BA_MOCK_RESPONSE.length).toBeGreaterThan(100)
    })

    it('contains Ambiguities section', () => {
      expect(BA_MOCK_RESPONSE).toContain('Ambiguities')
    })

    it('contains User Stories section', () => {
      expect(BA_MOCK_RESPONSE).toContain('User Stor')
    })

    it('contains Clarifying Questions section', () => {
      expect(BA_MOCK_RESPONSE).toContain('Clarif')
    })

    it('contains Non-Functional Requirements', () => {
      expect(BA_MOCK_RESPONSE).toContain('Non-Functional')
    })

    it('contains Risk section', () => {
      expect(BA_MOCK_RESPONSE).toContain('Risk')
    })
  })

  describe('PO_MOCK_RESPONSE', () => {
    it('is valid JSON', () => {
      expect(() => JSON.parse(PO_MOCK_RESPONSE)).not.toThrow()
    })

    it('has prioritizedItems array', () => {
      const parsed = JSON.parse(PO_MOCK_RESPONSE)
      expect(Array.isArray(parsed.prioritizedItems)).toBe(true)
      expect(parsed.prioritizedItems.length).toBeGreaterThan(0)
    })

    it('each prioritized item has id, priority and rationale', () => {
      const { prioritizedItems } = JSON.parse(PO_MOCK_RESPONSE)
      for (const item of prioritizedItems) {
        expect(typeof item.id).toBe('string')
        expect(['must', 'should', 'could', 'wont']).toContain(item.priority)
        expect(typeof item.rationale).toBe('string')
        expect(item.rationale.length).toBeGreaterThan(0)
      }
    })

    it('has sprintPlan with goal and capacity', () => {
      const { sprintPlan } = JSON.parse(PO_MOCK_RESPONSE)
      expect(typeof sprintPlan.sprintGoal).toBe('string')
      expect(sprintPlan.sprintGoal.length).toBeGreaterThan(0)
      expect(typeof sprintPlan.capacity).toBe('number')
      expect(sprintPlan.capacity).toBeGreaterThan(0)
    })

    it('sprint plan references valid backlog IDs', () => {
      const { sprintPlan } = JSON.parse(PO_MOCK_RESPONSE)
      expect(Array.isArray(sprintPlan.selectedItemIds)).toBe(true)
      for (const id of sprintPlan.selectedItemIds) {
        expect(id).toMatch(/^bl-\d{3}$/)
      }
    })

    it('has key risks array', () => {
      const { sprintPlan } = JSON.parse(PO_MOCK_RESPONSE)
      expect(Array.isArray(sprintPlan.keyRisks)).toBe(true)
      expect(sprintPlan.keyRisks.length).toBeGreaterThan(0)
    })
  })

  describe('streamMockBAResponse', () => {
    beforeEach(() => vi.useFakeTimers())
    afterEach(() => vi.useRealTimers())

    it('yields at least one token', async () => {
      const gen = streamMockBAResponse()
      const nextPromise = gen.next()
      await vi.runAllTimersAsync()
      const first = await nextPromise
      expect(first.done).toBe(false)
      expect(typeof first.value).toBe('string')
    })

    it('combined output equals the full BA_MOCK_RESPONSE', async () => {
      let combined = ''
      const collect = async () => {
        for await (const chunk of streamMockBAResponse()) {
          combined += chunk
        }
      }
      const p = collect()
      await vi.runAllTimersAsync()
      await p
      expect(combined).toBe(BA_MOCK_RESPONSE)
    })
  })

  describe('streamMockPOResponse', () => {
    beforeEach(() => vi.useFakeTimers())
    afterEach(() => vi.useRealTimers())

    it('yields at least one token', async () => {
      const gen = streamMockPOResponse()
      const nextPromise = gen.next()
      await vi.runAllTimersAsync()
      const first = await nextPromise
      expect(first.done).toBe(false)
      expect(typeof first.value).toBe('string')
    })

    it('combined output equals the full PO_MOCK_RESPONSE', async () => {
      let combined = ''
      const collect = async () => {
        for await (const chunk of streamMockPOResponse()) {
          combined += chunk
        }
      }
      const p = collect()
      await vi.runAllTimersAsync()
      await p
      expect(combined).toBe(PO_MOCK_RESPONSE)
    })
  })
})
