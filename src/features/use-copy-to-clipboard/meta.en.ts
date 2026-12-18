import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary: 'Copies text to the clipboard and keeps the last copied value.',
  usage: `import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard"

function CopyButton({ text }: { text: string }) {
  const [copied, copy] = useCopyToClipboard()
  return <button onClick={() => copy(text)}>{copied === text ? "Copied!" : "Copy"}</button>
}`,
  description: [
    'useCopyToClipboard returns the last text that was copied and a `copy` function that writes to the clipboard through `navigator.clipboard`. `copy` is async and resolves to `true` on success, or to `false` when the Clipboard API is not available (insecure context, no permission), without throwing.',
  ],
  returns:
    'A tuple: the last copied text (or `null`) and the `copy(text) => Promise<boolean>` function.',
  typeAliases: {
    CopyFn: {
      description: 'The copy function.',
      fields: { '(text)': 'Copies the text; resolves to true on success, false on failure.' },
    },
  },
  notes: [
    {
      title: 'Fails without throwing',
      body: 'The Clipboard API needs a secure context (https) and can be denied by permission. Instead of throwing, copy returns false and the caller decides what to do, such as a fallback or a message.',
    },
  ],
}
