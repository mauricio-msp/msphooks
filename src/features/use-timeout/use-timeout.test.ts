import { renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useTimeout } from './index'

describe('useTimeout', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('runs the callback once after the delay', () => {
    const callback = vi.fn()
    renderHook(() => useTimeout(callback, 200))
    expect(callback).not.toHaveBeenCalled()
    vi.advanceTimersByTime(200)
    expect(callback).toHaveBeenCalledTimes(1)
    vi.advanceTimersByTime(1000)
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('does not schedule when delay is null', () => {
    const callback = vi.fn()
    renderHook(() => useTimeout(callback, null))
    vi.advanceTimersByTime(1000)
    expect(callback).not.toHaveBeenCalled()
  })

  it('cancels the pending timeout on unmount', () => {
    const callback = vi.fn()
    const { unmount } = renderHook(() => useTimeout(callback, 200))
    unmount()
    vi.advanceTimersByTime(200)
    expect(callback).not.toHaveBeenCalled()
  })

  it('restarts when the delay changes', () => {
    const callback = vi.fn()
    const { rerender } = renderHook(({ delay }) => useTimeout(callback, delay), {
      initialProps: { delay: 200 as number | null },
    })
    vi.advanceTimersByTime(100)

    // Changing the delay clears the old timer and starts a fresh 300ms one.
    rerender({ delay: 300 })
    vi.advanceTimersByTime(100)
    expect(callback).not.toHaveBeenCalled()
    vi.advanceTimersByTime(200)
    expect(callback).toHaveBeenCalledTimes(1)
  })
})
