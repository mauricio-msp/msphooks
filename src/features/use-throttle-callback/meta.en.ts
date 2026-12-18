import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary: 'A throttled version of a function: it runs at most once per interval.',
  description: [
    'useThrottleCallback returns a stable version of `callback` limited to one run per `intervalMs`. The first call runs right away (leading edge); later calls inside the window are limited, and the latest one runs at the end of the window (trailing edge). `cancel` aborts a pending run.',
    'Unlike debounce, which waits for silence, throttle guarantees periodic runs during a continuous burst. It is ideal for high-frequency events (pointermove, scroll handlers) where you want to react regularly, not only at the end.',
  ],
  parameters: {
    callback: 'The function to throttle. The latest one is always used.',
    intervalMs: 'Minimum interval between runs, in ms.',
  },
  returns: 'The throttled function, with a `cancel()` method to abort a pending run.',
  typeAliases: {
    'ThrottledFn<A>': {
      description: 'The throttled function.',
      fields: {
        '(...args)': 'Runs within the interval limit.',
        cancel: 'Cancels the pending trailing run.',
      },
    },
  },
  notes: [
    {
      title: 'Leading + trailing',
      body: 'The first call fires right away; the last one of a burst fires when the window closes. So the first action is not lost (leading) and the last one is not left out (trailing).',
    },
    {
      title: 'Callback in a ref',
      body: 'As in debounce, the callback lives in a ref updated by an effect and the wrapper is memoized by intervalMs, so its identity is stable even with an inline callback.',
    },
  ],
}
