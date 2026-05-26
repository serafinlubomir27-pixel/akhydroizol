import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useCountUp } from '@/hooks/useCountUp'

describe('useCountUp', () => {
  beforeEach(() => { vi.useFakeTimers() })
  afterEach(() => { vi.useRealTimers() })

  it('starts at 0', () => {
    const { result } = renderHook(() => useCountUp({ target: 500, duration: 1000 }))
    expect(result.current).toBe(0)
  })

  it('reaches target after duration', () => {
    const { result } = renderHook(() => useCountUp({ target: 500, duration: 1000, start: true }))
    act(() => { vi.advanceTimersByTime(1100) })
    expect(result.current).toBe(500)
  })

  it('stays at 0 when start is false', () => {
    const { result } = renderHook(() => useCountUp({ target: 500, duration: 1000, start: false }))
    act(() => { vi.advanceTimersByTime(1100) })
    expect(result.current).toBe(0)
  })
})
