import { useState, useCallback } from 'react'
import { streamClaudeResponse } from '../lib/claude'
import { streamMockBAResponse, streamMockPOResponse } from '../lib/mockResponses'

type DemoType = 'ba' | 'po'

interface UseClaudeStreamReturn {
  text: string
  isStreaming: boolean
  error: string | null
  usedMock: boolean
  stream: (systemPrompt: string, userMessage: string, type: DemoType) => Promise<void>
  reset: () => void
}

export function useClaudeStream(): UseClaudeStreamReturn {
  const [text, setText] = useState('')
  const [isStreaming, setIsStreaming] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [usedMock, setUsedMock] = useState(false)

  const reset = useCallback(() => {
    setText('')
    setIsStreaming(false)
    setError(null)
    setUsedMock(false)
  }, [])

  const stream = useCallback(async (
    systemPrompt: string,
    userMessage: string,
    type: DemoType,
  ) => {
    setIsStreaming(true)
    setError(null)
    setText('')
    setUsedMock(false)

    try {
      let generator: AsyncGenerator<string>

      try {
        generator = streamClaudeResponse(systemPrompt, userMessage)
        // Test first chunk to see if it throws
        const firstChunk = await generator.next()
        if (!firstChunk.done) {
          setText(firstChunk.value)
          for await (const chunk of generator) {
            setText(prev => prev + chunk)
          }
        }
      } catch {
        // Fallback to mock
        setUsedMock(true)
        setText('')
        const mockGen = type === 'ba' ? streamMockBAResponse() : streamMockPOResponse()
        for await (const chunk of mockGen) {
          setText(prev => prev + chunk)
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setIsStreaming(false)
    }
  }, [])

  return { text, isStreaming, error, usedMock, stream, reset }
}
