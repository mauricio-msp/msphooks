import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { useSessionStorage } from './index'

afterEach(() => {
  sessionStorage.clear()
})

describe('useSessionStorage', () => {
  it('returns initialValue when empty', () => {
    const { result } = renderHook(() => useSessionStorage('k', 'fallback'))
    expect(result.current[0]).toBe('fallback')
  })

  it('reads an existing stored value', () => {
    sessionStorage.setItem('k', JSON.stringify('stored'))
    const { result } = renderHook(() => useSessionStorage('k', ''))
    expect(result.current[0]).toBe('stored')
  })

  it('persists and updates the current tab on write', () => {
    const { result } = renderHook(() => useSessionStorage('k', ''))
    act(() => result.current[1]('hello'))
    expect(result.current[0]).toBe('hello')
    expect(sessionStorage.getItem('k')).toBe(JSON.stringify('hello'))
  })

  it('supports an updater function', () => {
    const { result } = renderHook(() => useSessionStorage('count', 0))
    act(() => result.current[1]((prev) => prev + 3))
    expect(result.current[0]).toBe(3)
  })
})
