import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useToggle } from './index'

describe('useToggle', () => {
  it('uses the initial value', () => {
    const { result } = renderHook(() => useToggle(true))
    expect(result.current[0]).toBe(true)
  })

  it('flips when called without an argument', () => {
    const { result } = renderHook(() => useToggle(false))
    act(() => result.current[1]())
    expect(result.current[0]).toBe(true)
    act(() => result.current[1]())
    expect(result.current[0]).toBe(false)
  })

  it('sets explicitly when given a boolean', () => {
    const { result } = renderHook(() => useToggle(false))
    act(() => result.current[1](true))
    expect(result.current[0]).toBe(true)
    act(() => result.current[1](true))
    expect(result.current[0]).toBe(true)
  })
})
