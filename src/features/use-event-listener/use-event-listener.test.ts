import { act, renderHook } from '@testing-library/react'
import { useRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { useEventListener } from './index'

describe('useEventListener', () => {
  it('listens on window by default', () => {
    const handler = vi.fn()
    renderHook(() => useEventListener('resize', handler))
    act(() => {
      window.dispatchEvent(new Event('resize'))
    })
    expect(handler).toHaveBeenCalledTimes(1)
  })

  it('listens on an element via ref', () => {
    const el = document.createElement('div')
    document.body.appendChild(el)
    const handler = vi.fn()
    renderHook(() => {
      const ref = useRef<HTMLDivElement>(el)
      useEventListener('click', handler, ref)
    })
    act(() => {
      el.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })
    expect(handler).toHaveBeenCalledTimes(1)
    el.remove()
  })

  it('always calls the latest handler without re-binding', () => {
    const first = vi.fn()
    const second = vi.fn()
    const { rerender } = renderHook(({ handler }) => useEventListener('resize', handler), {
      initialProps: { handler: first },
    })
    rerender({ handler: second })
    act(() => {
      window.dispatchEvent(new Event('resize'))
    })
    expect(first).not.toHaveBeenCalled()
    expect(second).toHaveBeenCalledTimes(1)
  })

  it('removes the listener on unmount', () => {
    const remove = vi.spyOn(window, 'removeEventListener')
    const { unmount } = renderHook(() => useEventListener('resize', () => {}))
    unmount()
    expect(remove).toHaveBeenCalledWith('resize', expect.any(Function), expect.anything())
  })

  it('does not re-bind when an inline options object changes identity', () => {
    const add = vi.spyOn(window, 'addEventListener')
    const { rerender } = renderHook(() => useEventListener('scroll', () => {}, { passive: true }))
    const calls = add.mock.calls.filter(([type]) => type === 'scroll').length
    rerender()
    rerender()
    expect(add.mock.calls.filter(([type]) => type === 'scroll')).toHaveLength(calls)
  })
})
