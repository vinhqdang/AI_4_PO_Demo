import { describe, it, expect, beforeEach, vi } from 'vitest'
import { getStoredApiKey, setStoredApiKey, clearStoredApiKey } from '../lib/storage'

describe('storage', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.restoreAllMocks()
  })

  describe('getStoredApiKey', () => {
    it('returns null when no key is stored', () => {
      expect(getStoredApiKey()).toBeNull()
    })

    it('returns the stored key', () => {
      localStorage.setItem('smartosc_demo_anthropic_key', 'sk-ant-test-123')
      expect(getStoredApiKey()).toBe('sk-ant-test-123')
    })

    it('returns null when localStorage throws', () => {
      vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
        throw new Error('Storage unavailable')
      })
      expect(getStoredApiKey()).toBeNull()
    })
  })

  describe('setStoredApiKey', () => {
    it('stores the key in localStorage', () => {
      setStoredApiKey('sk-ant-api03-abc')
      expect(localStorage.getItem('smartosc_demo_anthropic_key')).toBe('sk-ant-api03-abc')
    })

    it('does not throw when localStorage throws', () => {
      vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
        throw new Error('Storage full')
      })
      expect(() => setStoredApiKey('sk-ant-test')).not.toThrow()
    })

    it('overwrites an existing key', () => {
      setStoredApiKey('sk-ant-first')
      setStoredApiKey('sk-ant-second')
      expect(getStoredApiKey()).toBe('sk-ant-second')
    })
  })

  describe('clearStoredApiKey', () => {
    it('removes the stored key', () => {
      localStorage.setItem('smartosc_demo_anthropic_key', 'sk-ant-test')
      clearStoredApiKey()
      expect(localStorage.getItem('smartosc_demo_anthropic_key')).toBeNull()
    })

    it('does not throw when no key exists', () => {
      expect(() => clearStoredApiKey()).not.toThrow()
    })

    it('does not throw when localStorage throws', () => {
      vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
        throw new Error('Storage error')
      })
      expect(() => clearStoredApiKey()).not.toThrow()
    })
  })

  describe('round-trip', () => {
    it('set then get returns the same key', () => {
      const key = 'sk-ant-api03-xyz-123'
      setStoredApiKey(key)
      expect(getStoredApiKey()).toBe(key)
    })

    it('set then clear then get returns null', () => {
      setStoredApiKey('sk-ant-test')
      clearStoredApiKey()
      expect(getStoredApiKey()).toBeNull()
    })
  })
})
