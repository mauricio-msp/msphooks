import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useThrottleCallback } from './index'

describe('useThrottleCallback', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('runs immediately on the leading edge', () => {
    const fn = vi.fn()
    const { result } = renderHook(() => useThrottleCallback(fn, 1000))
    act(() => {
      result.current('a')
    })
    expect(fn).toHaveBeenCalledTimes(1)
    expect(fn).toHaveBeenCalledWith('a')
  })

  it('caps calls to once per interval and runs the trailing latest', () => {
    const fn = vi.fn()
    const { result } = renderHook(() => useThrottleCallback(fn, 1000))
    act(() => {
      result.current('a') // leading, runs now
      result.current('b') // within window, scheduled
      result.current('c') // within window, replaces pending args
    })
    expect(fn).toHaveBeenCalledTimes(1)
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(fn).toHaveBeenCalledTimes(2)
    expect(fn).toHaveBeenLastCalledWith('c')
  })

  it('cancel drops a pending trailing call', () => {
    const fn = vi.fn()
    const { result } = renderHook(() => useThrottleCallback(fn, 1000))
    act(() => {
      result.current('a') // leading
      result.current('b') // pending trailing
      result.current.cancel()
      vi.advanceTimersByTime(1000)
    })
    expect(fn).toHaveBeenCalledTimes(1)
  })
})
