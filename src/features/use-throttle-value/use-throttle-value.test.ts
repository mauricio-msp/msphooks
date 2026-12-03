import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useThrottleValue } from './index'

describe('useThrottleValue', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('returns the initial value', () => {
    const { result } = renderHook(() => useThrottleValue('a', 500))
    expect(result.current).toBe('a')
  })

  it('throttles rapid changes to the latest value', () => {
    const { result, rerender } = renderHook(({ v }) => useThrottleValue(v, 500), {
      initialProps: { v: 'a' },
    })
    rerender({ v: 'b' })
    expect(result.current).toBe('a')
    rerender({ v: 'c' })
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(result.current).toBe('c')
  })
})
