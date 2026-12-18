import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary: 'A "delayed" version of a value, which only updates after a period without changes.',
  usage: `import { useState } from "react"
import { useDebounceValue } from "@/hooks/use-debounce-value"

function Search() {
  const [query, setQuery] = useState("")
  const debounced = useDebounceValue(query, 300)
  // run the search with 'debounced', not with 'query'
  return <input value={query} onChange={(e) => setQuery(e.target.value)} />
}`,
  description: [
    'useDebounceValue returns a copy of `value` that only updates after `delayMs` without new changes. Each change restarts the timer; the cleanup of the effect cancels the pending update, so intermediate values (fast typing) are never emitted.',
    'It is the classic case of search and auto-save: connect the input to the immediate state and start the expensive work with the debounced value.',
  ],
  parameters: { value: 'The value to debounce.', delayMs: 'Waiting time, in milliseconds.' },
  returns: 'The delayed copy of `value`, updated after `delayMs` without changes.',
  notes: [
    {
      title: 'The cleanup is the debounce',
      body: 'The effect runs again on every change of value: the cleanup cancels the previous setTimeout before the next one is scheduled. Without that clearTimeout, every intermediate value would be emitted after the delay.',
    },
  ],
}
