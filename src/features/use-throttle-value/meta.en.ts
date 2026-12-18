import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary: 'A copy of a value that changes at most once per interval.',
  usage: `import { useState } from "react"
import { useThrottleValue } from "@/hooks/use-throttle-value"

function Preview() {
  const [text, setText] = useState("")
  const throttled = useThrottleValue(text, 200)
  // render the expensive preview with 'throttled'
  return <input value={text} onChange={(e) => setText(e.target.value)} />
}`,
  description: [
    'useThrottleValue returns a copy of `value` that changes at most once every `intervalMs`. Fast changes are grouped and the latest one is applied when the window closes, which helps to follow a source that changes a lot (typing, movement) without rendering on every change.',
    'The difference from useDebounceValue: debounce only updates after silence; throttle updates at regular intervals even during a continuous burst. Choose throttle when you need periodic feedback, not only at the end.',
  ],
  parameters: {
    value: 'The value to throttle.',
    intervalMs: 'Minimum interval between updates, in ms.',
  },
  returns: 'The throttled copy of `value`, which changes at most once per interval.',
  notes: [
    {
      title: 'Throttle vs debounce',
      body: 'Debounce waits for the changes to stop and updates once; throttle updates regularly during the burst. Use throttle for progress bars, continuous previews and sensor readings; debounce for search and auto-save.',
    },
  ],
}
