import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary: 'The previous value of a prop or state, useful to compare with the current one.',
  description: [
    'usePrevious returns the value that `value` had before the last change. On the first render there is no previous value, and it returns `undefined`.',
    'It compares during render and keeps the pair in state, the pattern the React documentation recommends. No ref is read during render, so the hook stays correct with concurrent rendering and with the React Compiler.',
  ],
  parameters: { value: 'The value to remember between renders.' },
  returns: 'The previous distinct value, or `undefined` before the first change.',
  notes: [
    {
      title: 'Why not a ref',
      body: 'The classic version keeps the value in a ref and reads it during render. React forbids reading ref.current in render, and the result is odd too: any unrelated render makes the "previous" equal to the current. By comparing during render, the previous value only changes when the value changes.',
    },
    {
      title: 'One extra render, and only on change',
      body: 'When value changes, the hook calls setState during render. React drops that render and starts over right away, before painting. Renders where value did not change cost nothing.',
    },
  ],
}
