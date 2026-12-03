import { act, renderHook } from '@testing-library/react'
import { StrictMode } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useWebSocket } from './index'

// jsdom has no WebSocket, a controllable mock lets us drive the events.
class MockWebSocket {
  static instances: MockWebSocket[] = []
  readyState = 0
  url: string
  private listeners: Record<string, ((event: unknown) => void)[]> = {}

  constructor(url: string) {
    this.url = url
    MockWebSocket.instances.push(this)
  }

  addEventListener(type: string, cb: (event: unknown) => void) {
    this.listeners[type] ??= []
    this.listeners[type].push(cb)
  }

  send() {}

  close() {
    this.readyState = 3
    this.fire('close', {})
  }

  fire(type: string, event: unknown) {
    for (const cb of this.listeners[type] ?? []) cb(event)
  }

  open() {
    this.readyState = 1
    this.fire('open', {})
  }

  message(data: unknown) {
    this.fire('message', { data })
  }
}

describe('useWebSocket', () => {
  beforeEach(() => {
    MockWebSocket.instances = []
    vi.stubGlobal('WebSocket', MockWebSocket)
  })
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('tracks readyState transitions', () => {
    const { result, unmount } = renderHook(() => useWebSocket('wss://test/a'))
    expect(result.current.readyState).toBe(0)
    act(() => {
      MockWebSocket.instances[0].open()
    })
    expect(result.current.readyState).toBe(1)
    unmount()
  })

  it('exposes the last message', () => {
    const { result, unmount } = renderHook(() => useWebSocket('wss://test/b'))
    act(() => {
      MockWebSocket.instances[0].open()
      MockWebSocket.instances[0].message('hi')
    })
    expect(result.current.lastMessage?.data).toBe('hi')
    unmount()
  })

  it('stays stable under StrictMode (no resubscribe loop)', () => {
    // StrictMode mounts/unmounts/mounts. If the store were deleted on the last
    // unsubscribe, getStore() would rebuild it on the next render, churning the
    // subscribe identity into an infinite update loop ("Maximum update depth").
    expect(() =>
      renderHook(() => useWebSocket('wss://test/strict'), { wrapper: StrictMode }),
    ).not.toThrow()
  })

  it('shares a single connection per URL', () => {
    const a = renderHook(() => useWebSocket('wss://test/c'))
    const b = renderHook(() => useWebSocket('wss://test/c'))
    expect(MockWebSocket.instances).toHaveLength(1)
    a.unmount()
    b.unmount()
  })

  it('delivers every message to onMessage, even in the same tick', () => {
    const onMessage = vi.fn()
    const { unmount } = renderHook(() => useWebSocket('wss://test/e', { onMessage }))
    act(() => {
      MockWebSocket.instances[0].open()
      MockWebSocket.instances[0].message('a')
      MockWebSocket.instances[0].message('b')
    })
    expect(onMessage).toHaveBeenCalledTimes(2)
    unmount()
  })

  it('ignores late events from a replaced socket', () => {
    const first = renderHook(() => useWebSocket('wss://test/f'))
    const old = MockWebSocket.instances[0]
    first.unmount()
    const second = renderHook(() => useWebSocket('wss://test/f'))
    act(() => {
      MockWebSocket.instances[1].open()
      old.fire('close', {})
    })
    expect(second.result.current.readyState).toBe(1)
    second.unmount()
  })

  it('closes the socket when the last subscriber unmounts', () => {
    const { unmount } = renderHook(() => useWebSocket('wss://test/d'))
    const socket = MockWebSocket.instances[0]
    unmount()
    expect(socket.readyState).toBe(3)
  })
})
