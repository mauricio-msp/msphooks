import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { useHash } from './index'

describe('useHash', () => {
  afterEach(() => {
    window.location.hash = ''
  })

  it('reads the initial hash', () => {
    window.location.hash = 'start'
    const { result } = renderHook(() => useHash())
    expect(result.current).toBe('#start')
  })

  it('reacts to hashchange', () => {
    const { result } = renderHook(() => useHash())
    act(() => {
      window.location.hash = 'next'
      // jsdom doesn't auto-fire hashchange on hash assignment; dispatch it.
      window.dispatchEvent(new Event('hashchange'))
    })
    expect(result.current).toBe('#next')
  })
})
