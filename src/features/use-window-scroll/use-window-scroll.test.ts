import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useWindowScroll } from './index'

describe('useWindowScroll', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('reads the initial scroll position', () => {
    vi.spyOn(window, 'scrollX', 'get').mockReturnValue(0)
    vi.spyOn(window, 'scrollY', 'get').mockReturnValue(0)
    const { result } = renderHook(() => useWindowScroll())
    expect(result.current).toEqual({ x: 0, y: 0 })
  })

  it('reacts to scroll events (coalesced per animation frame)', () => {
    vi.useFakeTimers()
    vi.spyOn(window, 'scrollX', 'get').mockReturnValue(0)
    const scrollY = vi.spyOn(window, 'scrollY', 'get').mockReturnValue(0)
    const { result } = renderHook(() => useWindowScroll())

    act(() => {
      scrollY.mockReturnValue(120)
      window.dispatchEvent(new Event('scroll'))
      // Notification is deferred to the next frame; flush it.
      vi.advanceTimersToNextFrame()
    })
    expect(result.current.y).toBe(120)
    vi.useRealTimers()
  })

  it('keeps a stable reference when nothing changes', () => {
    vi.spyOn(window, 'scrollX', 'get').mockReturnValue(0)
    vi.spyOn(window, 'scrollY', 'get').mockReturnValue(0)
    const { result, rerender } = renderHook(() => useWindowScroll())
    const first = result.current
    rerender()
    expect(result.current).toBe(first)
  })
})
