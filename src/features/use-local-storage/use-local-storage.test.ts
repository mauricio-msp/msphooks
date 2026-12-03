import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useLocalStorage } from './index'

afterEach(() => {
  localStorage.clear()
})

describe('useLocalStorage', () => {
  it('returns initialValue when the key is empty', () => {
    const { result } = renderHook(() => useLocalStorage('k', 0))
    expect(result.current[0]).toBe(0)
  })

  it('reads an existing stored value', () => {
    localStorage.setItem('k', JSON.stringify(42))
    const { result } = renderHook(() => useLocalStorage('k', 0))
    expect(result.current[0]).toBe(42)
  })

  it('persists and updates via the setter', () => {
    const { result } = renderHook(() => useLocalStorage('k', 0))
    act(() => result.current[1](5))
    expect(result.current[0]).toBe(5)
    expect(localStorage.getItem('k')).toBe('5')
  })

  it('supports an updater function', () => {
    const { result } = renderHook(() => useLocalStorage('k', 1))
    act(() => result.current[1]((prev) => prev + 1))
    expect(result.current[0]).toBe(2)
  })

  it('syncs from a cross-tab storage event', () => {
    const { result } = renderHook(() => useLocalStorage('k', 0))
    act(() => {
      localStorage.setItem('k', JSON.stringify(99))
      window.dispatchEvent(new StorageEvent('storage', { key: 'k' }))
    })
    expect(result.current[0]).toBe(99)
  })

  it('keeps a stable value reference when the raw string is unchanged', () => {
    const initial = { a: 0 }
    localStorage.setItem('k', JSON.stringify({ a: 1 }))
    const { result, rerender } = renderHook(() => useLocalStorage('k', initial))
    const first = result.current[0]
    rerender()
    expect(result.current[0]).toBe(first)
  })

  it('keeps a stable value for an inline initialValue on an empty key', () => {
    const { result, rerender } = renderHook(() => useLocalStorage('k', { a: 0 }))
    const first = result.current[0]
    rerender()
    expect(result.current[0]).toBe(first)
  })

  it('removes the key and falls back to initialValue', () => {
    const { result } = renderHook(() => useLocalStorage('k', 0))
    act(() => result.current[1](7))
    act(() => result.current[2]())
    expect(result.current[0]).toBe(0)
    expect(localStorage.getItem('k')).toBeNull()
  })

  it('does not throw when storage is unavailable', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('denied', 'SecurityError')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('full', 'QuotaExceededError')
    })
    const { result } = renderHook(() => useLocalStorage('k', 3))
    expect(result.current[0]).toBe(3)
    expect(() => act(() => result.current[1](4))).not.toThrow()
    vi.restoreAllMocks()
  })
})
