import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useCopyToClipboard } from './index'

describe('useCopyToClipboard', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('starts with null', () => {
    const { result } = renderHook(() => useCopyToClipboard())
    expect(result.current[0]).toBeNull()
  })

  it('writes text and stores the copied value', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { clipboard: { writeText } })

    const { result } = renderHook(() => useCopyToClipboard())
    let ok = false
    await act(async () => {
      ok = await result.current[1]('hello')
    })
    expect(ok).toBe(true)
    expect(writeText).toHaveBeenCalledWith('hello')
    expect(result.current[0]).toBe('hello')

    vi.unstubAllGlobals()
  })

  it('returns false when the clipboard API is missing', async () => {
    vi.stubGlobal('navigator', {})
    const { result } = renderHook(() => useCopyToClipboard())
    let ok = true
    await act(async () => {
      ok = await result.current[1]('x')
    })
    expect(ok).toBe(false)
    expect(result.current[0]).toBeNull()
    vi.unstubAllGlobals()
  })
})
