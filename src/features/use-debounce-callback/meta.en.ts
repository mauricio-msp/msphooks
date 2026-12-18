import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary: 'A debounced version of a function: it only runs after a period without new calls.',
  description: [
    'useDebounceCallback returns a stable version of `callback` that only fires after `delayMs` without new calls. Each call restarts the timer; the `cancel` method drops a pending run. It is the "function" sibling of useDebounceValue, useful when you want to debounce an action (save, search) and not a value.',
    'The identity of the returned function only changes when `delayMs` changes. A `ref` always holds the latest `callback`, so passing a different inline function on every render does not recreate the wrapper or lose the pending timer.',
  ],
  parameters: {
    callback: 'The function to debounce. The latest one is always used.',
    delayMs: 'Waiting time without calls, in ms.',
  },
  returns: 'The debounced function, with a `cancel()` method to abort a pending run.',
  typeAliases: {
    'DebouncedFn<A>': {
      description: 'The debounced function.',
      fields: { '(...args)': 'Schedules the run.', cancel: 'Cancels a pending run.' },
    },
  },
  notes: [
    {
      title: 'Callback in a ref, stable identity',
      body: 'The callback lives in a ref updated by an effect, and the wrapper is memoized by delayMs. The returned function keeps its identity between renders (the timer is not recreated) even when it receives a different inline callback every time.',
    },
    {
      title: 'Cleanup on unmount',
      body: 'A cleanup effect calls clearTimeout on unmount, so a pending run never touches a component that is gone.',
    },
  ],
}
