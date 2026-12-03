import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useWindowSize } from './index'

function setSize(width: number, height: number) {
  Object.defineProperty(window, 'innerWidth', { value: width, configurable: true, writable: true })
  Object.defineProperty(window, 'innerHeight', {
    value: height,
    configurable: true,
    writable: true,
  })
}

describe('useWindowSize', () => {
  it('reads the current window dimensions', () => {
    setSize(1280, 720)
    const { result } = renderHook(() => useWindowSize())
    expect(result.current).toEqual({ width: 1280, height: 720 })
  })

  it('updates on resize', () => {
    setSize(1280, 720)
    const { result } = renderHook(() => useWindowSize())

    act(() => {
      setSize(800, 600)
      window.dispatchEvent(new Event('resize'))
    })
    expect(result.current).toEqual({ width: 800, height: 600 })
  })

  // The whole point of the two-store design: the returned object keeps a stable
  // reference across re-renders when the values have not changed. A naive
  // single-object getSnapshot would fail this (and loop forever in React).
  it('returns a referentially stable object when size is unchanged', () => {
    setSize(1024, 768)
    const { result, rerender } = renderHook(() => useWindowSize())
    const first = result.current
    rerender()
    expect(result.current).toBe(first)
  })

  it('produces a new reference only when a dimension changes', () => {
    setSize(1024, 768)
    const { result } = renderHook(() => useWindowSize())
    const first = result.current

    act(() => {
      setSize(1024, 500)
      window.dispatchEvent(new Event('resize'))
    })
    expect(result.current).not.toBe(first)
    expect(result.current).toEqual({ width: 1024, height: 500 })
  })
})
