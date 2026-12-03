import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useDebounceCallback } from './index'

describe('useDebounceCallback', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('runs the callback only after the delay', () => {
    const fn = vi.fn()
    const { result } = renderHook(() => useDebounceCallback(fn, 300))
    act(() => {
      result.current('a')
    })
    expect(fn).not.toHaveBeenCalled()
    act(() => {
      vi.advanceTimersByTime(300)
    })
    expect(fn).toHaveBeenCalledTimes(1)
    expect(fn).toHaveBeenCalledWith('a')
  })

  it('resets the timer on rapid calls', () => {
    const fn = vi.fn()
    const { result } = renderHook(() => useDebounceCallback(fn, 300))
    act(() => {
      result.current('a')
      vi.advanceTimersByTime(200)
      result.current('b')
    })
    act(() => {
      vi.advanceTimersByTime(300)
    })
    expect(fn).toHaveBeenCalledTimes(1)
    expect(fn).toHaveBeenCalledWith('b')
  })

  it('cancel drops a pending call', () => {
    const fn = vi.fn()
    const { result } = renderHook(() => useDebounceCallback(fn, 300))
    act(() => {
      result.current('a')
      result.current.cancel()
      vi.advanceTimersByTime(300)
    })
    expect(fn).not.toHaveBeenCalled()
  })
})
