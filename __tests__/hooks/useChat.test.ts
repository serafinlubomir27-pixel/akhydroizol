import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useChat } from '@/hooks/useChat'

// Mock fetch
global.fetch = vi.fn()

describe('useChat', () => {
  beforeEach(() => { vi.clearAllMocks() })

  it('starts with empty messages', () => {
    const { result } = renderHook(() => useChat())
    expect(result.current.messages).toHaveLength(0)
  })

  it('adds user message on send', async () => {
    ;(global.fetch as ReturnType<typeof vi.fn>).mockResolvedValue({
      ok: true,
      body: new ReadableStream({ start(c) { c.close() } }),
    })
    const { result } = renderHook(() => useChat())
    await act(async () => { await result.current.send('Testová otázka') })
    expect(result.current.messages[0].role).toBe('user')
    expect(result.current.messages[0].content).toBe('Testová otázka')
  })

  it('sets loading true during request', async () => {
    let resolve: () => void
    const pending = new Promise<void>((r) => { resolve = r })
    ;(global.fetch as ReturnType<typeof vi.fn>).mockReturnValue(
      pending.then(() => ({ ok: true, body: new ReadableStream({ start(c) { c.close() } }) }))
    )
    const { result } = renderHook(() => useChat())
    act(() => { result.current.send('Test') })
    expect(result.current.loading).toBe(true)
    resolve!()
  })
})
