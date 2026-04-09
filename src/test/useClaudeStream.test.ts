import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useClaudeStream } from '../hooks/useClaudeStream'

// Mock the claude and mockResponses modules
vi.mock('../lib/claude', () => ({
  streamClaudeResponse: vi.fn(),
}))

vi.mock('../lib/mockResponses', () => ({
  streamMockBAResponse: vi.fn(),
  streamMockPOResponse: vi.fn(),
}))

import { streamClaudeResponse } from '../lib/claude'
import { streamMockBAResponse, streamMockPOResponse } from '../lib/mockResponses'

async function* makeGenerator(tokens: string[]): AsyncGenerator<string> {
  for (const t of tokens) yield t
}

describe('useClaudeStream', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('starts in idle state', () => {
    const { result } = renderHook(() => useClaudeStream())
    expect(result.current.text).toBe('')
    expect(result.current.isStreaming).toBe(false)
    expect(result.current.error).toBeNull()
    expect(result.current.usedMock).toBe(false)
  })

  it('reset() clears all state', async () => {
    vi.mocked(streamMockBAResponse).mockReturnValue(makeGenerator(['hello']))
    vi.mocked(streamClaudeResponse).mockImplementation(() => { throw new Error('NO_API_KEY') })

    const { result } = renderHook(() => useClaudeStream())

    await act(async () => {
      await result.current.stream('sys', 'user', 'ba')
    })

    act(() => result.current.reset())

    expect(result.current.text).toBe('')
    expect(result.current.isStreaming).toBe(false)
    expect(result.current.error).toBeNull()
    expect(result.current.usedMock).toBe(false)
  })

  it('uses mock when API key is missing (NO_API_KEY error)', async () => {
    vi.mocked(streamClaudeResponse).mockImplementation(() => { throw new Error('NO_API_KEY') })
    vi.mocked(streamMockBAResponse).mockReturnValue(makeGenerator(['hello', ' world']))

    const { result } = renderHook(() => useClaudeStream())

    await act(async () => {
      await result.current.stream('sys', 'user', 'ba')
    })

    expect(result.current.text).toBe('hello world')
    expect(result.current.usedMock).toBe(true)
    expect(result.current.isStreaming).toBe(false)
  })

  it('uses PO mock generator for po type', async () => {
    vi.mocked(streamClaudeResponse).mockImplementation(() => { throw new Error('NO_API_KEY') })
    vi.mocked(streamMockPOResponse).mockReturnValue(makeGenerator(['{"prioritizedItems":[]}']))

    const { result } = renderHook(() => useClaudeStream())

    await act(async () => {
      await result.current.stream('sys', 'user', 'po')
    })

    expect(vi.mocked(streamMockPOResponse)).toHaveBeenCalledOnce()
    expect(vi.mocked(streamMockBAResponse)).not.toHaveBeenCalled()
    expect(result.current.usedMock).toBe(true)
  })

  it('streams real response when API returns chunks', async () => {
    async function* realStream(): AsyncGenerator<string> {
      yield 'chunk1'
      yield ' chunk2'
    }
    vi.mocked(streamClaudeResponse).mockReturnValue(realStream())

    const { result } = renderHook(() => useClaudeStream())

    await act(async () => {
      await result.current.stream('sys', 'user', 'ba')
    })

    expect(result.current.text).toBe('chunk1 chunk2')
    expect(result.current.usedMock).toBe(false)
    expect(result.current.isStreaming).toBe(false)
  })

  it('sets isStreaming = false after completion', async () => {
    vi.mocked(streamClaudeResponse).mockImplementation(() => { throw new Error('NO_API_KEY') })
    vi.mocked(streamMockBAResponse).mockReturnValue(makeGenerator(['done']))

    const { result } = renderHook(() => useClaudeStream())

    await act(async () => {
      await result.current.stream('sys', 'user', 'ba')
    })

    expect(result.current.isStreaming).toBe(false)
  })

  it('resets text on each new stream call', async () => {
    vi.mocked(streamClaudeResponse).mockImplementation(() => { throw new Error('NO_API_KEY') })
    vi.mocked(streamMockBAResponse)
      .mockReturnValueOnce(makeGenerator(['first']))
      .mockReturnValueOnce(makeGenerator(['second']))

    const { result } = renderHook(() => useClaudeStream())

    await act(async () => { await result.current.stream('s', 'u', 'ba') })
    expect(result.current.text).toBe('first')

    await act(async () => { await result.current.stream('s', 'u', 'ba') })
    expect(result.current.text).toBe('second')
  })
})
