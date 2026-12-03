import { renderHook } from '@testing-library/react'
import { useRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { useClickOutside } from './index'

describe('useClickOutside', () => {
  it('calls the handler on an outside press', () => {
    const inside = document.createElement('div')
    document.body.appendChild(inside)
    const outside = document.createElement('div')
    document.body.appendChild(outside)

    const handler = vi.fn()
    renderHook(() => {
      const ref = useRef<HTMLDivElement>(inside)
      useClickOutside(ref, handler)
    })

    outside.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true }))
    expect(handler).toHaveBeenCalledTimes(1)

    inside.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true }))
    expect(handler).toHaveBeenCalledTimes(1)

    inside.remove()
    outside.remove()
  })

  it('removes its listeners on unmount', () => {
    // useEventListener binds on window by default.
    const remove = vi.spyOn(window, 'removeEventListener')
    const { unmount } = renderHook(() => {
      const ref = useRef<HTMLDivElement>(null)
      useClickOutside(ref, () => {})
    })
    unmount()
    expect(remove).toHaveBeenCalledWith('pointerdown', expect.any(Function), expect.anything())
  })
})
