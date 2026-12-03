import { renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useInterval } from './index'

describe('useInterval', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('runs the callback on each interval', () => {
    const callback = vi.fn()
    renderHook(() => useInterval(callback, 100))
    vi.advanceTimersByTime(350)
    expect(callback).toHaveBeenCalledTimes(3)
  })

  it('does not schedule when delay is null', () => {
    const callback = vi.fn()
    renderHook(() => useInterval(callback, null))
    vi.advanceTimersByTime(1000)
    expect(callback).not.toHaveBeenCalled()
  })

  it('always calls the latest callback without rescheduling', () => {
    const first = vi.fn()
    const second = vi.fn()
    const { rerender } = renderHook(({ cb }) => useInterval(cb, 100), {
      initialProps: { cb: first },
    })
    vi.advanceTimersByTime(100)
    expect(first).toHaveBeenCalledTimes(1)

    rerender({ cb: second })
    vi.advanceTimersByTime(100)
    expect(first).toHaveBeenCalledTimes(1)
    expect(second).toHaveBeenCalledTimes(1)
  })

  it('reschedules when the delay changes', () => {
    const callback = vi.fn()
    const { rerender } = renderHook(({ delay }) => useInterval(callback, delay), {
      initialProps: { delay: 100 as number | null },
    })
    vi.advanceTimersByTime(100)
    expect(callback).toHaveBeenCalledTimes(1)

    rerender({ delay: null })
    vi.advanceTimersByTime(500)
    expect(callback).toHaveBeenCalledTimes(1)
  })
})
