import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useIntersectionObserver } from './index'

// jsdom has no IntersectionObserver. This mock captures the callback so the test
// can drive intersection changes.
type IoCallback = (entries: Array<{ isIntersecting: boolean }>) => void
let lastCallback: IoCallback | null = null

class MockIntersectionObserver {
  constructor(cb: IoCallback) {
    lastCallback = cb
  }
  observe() {}
  unobserve() {}
  disconnect() {}
}

describe('useIntersectionObserver', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    lastCallback = null
  })

  it('starts not intersecting', () => {
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver)
    const { result } = renderHook(() => useIntersectionObserver())
    expect(result.current.isIntersecting).toBe(false)
  })

  it('reports intersection when the observer fires', () => {
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver)
    const { result } = renderHook(() => useIntersectionObserver())

    act(() => {
      result.current.ref(document.createElement('div'))
    })
    act(() => {
      lastCallback?.([{ isIntersecting: true }])
    })
    expect(result.current.isIntersecting).toBe(true)
  })
})
