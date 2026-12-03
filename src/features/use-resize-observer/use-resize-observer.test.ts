import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useResizeObserver } from './index'

// jsdom has no ResizeObserver. This mock captures the callback so the test can
// drive a size change.
type RoCallback = (entries: Array<{ contentRect: { width: number; height: number } }>) => void
let lastCallback: RoCallback | null = null

class MockResizeObserver {
  constructor(cb: RoCallback) {
    lastCallback = cb
  }
  observe() {}
  unobserve() {}
  disconnect() {}
}

describe('useResizeObserver', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    lastCallback = null
  })

  it('is undefined before the first measurement', () => {
    vi.stubGlobal('ResizeObserver', MockResizeObserver)
    const el = document.createElement('div')
    const { result } = renderHook(() => useResizeObserver())
    act(() => result.current.ref(el))
    expect(result.current.size).toBeUndefined()
  })

  it('reports the size when the observer fires', () => {
    vi.stubGlobal('ResizeObserver', MockResizeObserver)
    const el = document.createElement('div')
    const { result } = renderHook(() => useResizeObserver())
    act(() => result.current.ref(el))
    act(() => {
      lastCallback?.([{ contentRect: { width: 200, height: 120 } }])
    })
    expect(result.current.size).toEqual({ width: 200, height: 120 })
  })
})
