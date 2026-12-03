import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useIdle } from './index'

describe('useIdle', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('starts with the initial state', () => {
    const { result } = renderHook(() => useIdle(1000))
    expect(result.current).toBe(false)
  })

  it('becomes idle after the timeout with no activity', () => {
    const { result } = renderHook(() => useIdle(1000))
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(result.current).toBe(true)
  })

  it('resets to active on activity and re-arms the timer', () => {
    const { result } = renderHook(() => useIdle(1000))
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(result.current).toBe(true)

    act(() => {
      window.dispatchEvent(new MouseEvent('mousemove'))
    })
    expect(result.current).toBe(false)

    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(result.current).toBe(true)
  })

  it('respects a custom initialState', () => {
    const { result } = renderHook(() => useIdle(1000, { initialState: true }))
    expect(result.current).toBe(true)
  })
})
