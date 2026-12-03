import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useFullscreen } from './index'

// jsdom implements no Fullscreen API. We drive it by hand: a configurable
// `document.fullscreenElement` getter and a dispatched `fullscreenchange` event.
function setFullscreenElement(element: Element | null) {
  Object.defineProperty(document, 'fullscreenElement', {
    configurable: true,
    get: () => element,
  })
}

afterEach(() => {
  setFullscreenElement(null)
  vi.restoreAllMocks()
})

describe('useFullscreen', () => {
  it('is not fullscreen while the ref is still null', () => {
    const ref = { current: null }
    const { result } = renderHook(() => useFullscreen(ref))
    expect(result.current.isFullscreen).toBe(false)
  })

  it('reports isFullscreen for the referenced element', () => {
    const element = document.createElement('div')
    const ref = { current: element }

    const { result } = renderHook(() => useFullscreen(ref))
    expect(result.current.isFullscreen).toBe(false)

    act(() => {
      setFullscreenElement(element)
      document.dispatchEvent(new Event('fullscreenchange'))
    })
    expect(result.current.isFullscreen).toBe(true)
  })

  it('enter() requests fullscreen on the element', async () => {
    const element = document.createElement('div')
    element.requestFullscreen = vi.fn().mockResolvedValue(undefined)
    const ref = { current: element }

    const { result } = renderHook(() => useFullscreen(ref))
    await act(async () => {
      await result.current.enter()
    })

    expect(element.requestFullscreen).toHaveBeenCalledOnce()
  })

  it('exit() calls document.exitFullscreen when active', async () => {
    const element = document.createElement('div')
    const ref = { current: element }
    document.exitFullscreen = vi.fn().mockResolvedValue(undefined)
    setFullscreenElement(element)

    const { result } = renderHook(() => useFullscreen(ref))
    await act(async () => {
      await result.current.exit()
    })

    expect(document.exitFullscreen).toHaveBeenCalledOnce()
  })

  it('keeps stable command identities across re-renders', () => {
    const ref = { current: document.createElement('div') }
    const { result, rerender } = renderHook(() => useFullscreen(ref))
    const { enter, exit, toggle } = result.current
    rerender()
    expect(result.current.enter).toBe(enter)
    expect(result.current.exit).toBe(exit)
    expect(result.current.toggle).toBe(toggle)
  })
})
