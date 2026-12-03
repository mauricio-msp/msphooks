import { renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useBreakpoints } from './index'

// useBreakpoints composes useMediaQuery, which reads window.matchMedia. Mock it
// to answer `(min-width: Npx)` against a fixed viewport width.
function setWidth(width: number) {
  vi.stubGlobal('matchMedia', (query: string) => {
    const match = /min-width:\s*(\d+)px/.exec(query)
    const min = match ? Number(match[1]) : 0
    return {
      matches: width >= min,
      media: query,
      addEventListener() {},
      removeEventListener() {},
      dispatchEvent() {
        return false
      },
    }
  })
}

describe('useBreakpoints', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('reports the active breakpoint for a given width', () => {
    setWidth(800)
    const { result } = renderHook(() => useBreakpoints())
    expect(result.current.sm).toBe(true)
    expect(result.current.md).toBe(true)
    expect(result.current.lg).toBe(false)
    expect(result.current.active).toBe('md')
  })

  it('reports xs between the xs and sm breakpoints', () => {
    setWidth(500)
    const { result } = renderHook(() => useBreakpoints())
    expect(result.current.xs).toBe(true)
    expect(result.current.sm).toBe(false)
    expect(result.current.active).toBe('xs')
  })

  it('is undefined below the smallest breakpoint', () => {
    setWidth(300)
    const { result } = renderHook(() => useBreakpoints())
    expect(result.current.xxs).toBe(false)
    expect(result.current.active).toBeUndefined()
  })
})
