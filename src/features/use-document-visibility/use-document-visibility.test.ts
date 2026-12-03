import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useDocumentVisibility } from './index'

function setVisibility(value: DocumentVisibilityState) {
  Object.defineProperty(document, 'visibilityState', { value, configurable: true })
}

describe('useDocumentVisibility', () => {
  it('reads the current visibility state', () => {
    setVisibility('visible')
    const { result } = renderHook(() => useDocumentVisibility())
    expect(result.current).toBe('visible')
  })

  it('reacts to visibilitychange', () => {
    setVisibility('visible')
    const { result } = renderHook(() => useDocumentVisibility())

    act(() => {
      setVisibility('hidden')
      document.dispatchEvent(new Event('visibilitychange'))
    })
    expect(result.current).toBe('hidden')
  })
})
