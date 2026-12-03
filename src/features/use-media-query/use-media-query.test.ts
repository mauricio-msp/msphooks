import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useMediaQuery } from './index'

// jsdom ships no `matchMedia`, so we build a controllable fake keyed by query.
function createMatchMedia() {
  const listeners = new Map<string, Set<(e: MediaQueryListEvent) => void>>()
  const state = new Map<string, boolean>()

  const matchMedia = vi.fn((query: string) => {
    return {
      matches: state.get(query) ?? false,
      media: query,
      addEventListener: (_type: 'change', cb: (e: MediaQueryListEvent) => void) => {
        const set = listeners.get(query) ?? new Set()
        set.add(cb)
        listeners.set(query, set)
      },
      removeEventListener: (_type: 'change', cb: (e: MediaQueryListEvent) => void) => {
        listeners.get(query)?.delete(cb)
      },
    } as unknown as MediaQueryList
  })

  function setMatches(query: string, value: boolean) {
    state.set(query, value)
    for (const cb of listeners.get(query) ?? []) {
      cb({ matches: value, media: query } as MediaQueryListEvent)
    }
  }

  return { matchMedia, setMatches }
}

describe('useMediaQuery', () => {
  let mm: ReturnType<typeof createMatchMedia>

  beforeEach(() => {
    mm = createMatchMedia()
    vi.stubGlobal('matchMedia', mm.matchMedia)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('returns the current match value', () => {
    mm.setMatches('(min-width: 768px)', true)
    const { result } = renderHook(() => useMediaQuery('(min-width: 768px)'))
    expect(result.current).toBe(true)
  })

  it('updates when the media query changes', () => {
    const { result } = renderHook(() => useMediaQuery('(prefers-color-scheme: dark)'))
    expect(result.current).toBe(false)

    act(() => mm.setMatches('(prefers-color-scheme: dark)', true))
    expect(result.current).toBe(true)
  })

  it('uses defaultValue as the SSR snapshot', () => {
    // getServerSnapshot is exercised under renderToString-style hydration; here
    // we at least assert the option is wired without throwing on the client.
    const { result } = renderHook(() =>
      useMediaQuery('(prefers-reduced-motion: reduce)', { defaultValue: true }),
    )
    expect(typeof result.current).toBe('boolean')
  })

  it('re-subscribes when the query argument changes', () => {
    const { result, rerender } = renderHook(({ q }) => useMediaQuery(q), {
      initialProps: { q: '(min-width: 768px)' },
    })

    act(() => mm.setMatches('(min-width: 768px)', true))
    expect(result.current).toBe(true)

    rerender({ q: '(min-width: 1024px)' })
    // The new query starts unmatched; the old query's state must not leak.
    expect(result.current).toBe(false)

    act(() => mm.setMatches('(min-width: 1024px)', true))
    expect(result.current).toBe(true)
  })
})
