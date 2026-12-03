import { useCallback, useState } from 'react'

export type CopyFn = (text: string) => Promise<boolean>

// Returns the last successfully copied text and a copy function. The function
// resolves to `true` on success, `false` when the Clipboard API is unavailable
// or the write is rejected (no permission / insecure context).
export function useCopyToClipboard(): [string | null, CopyFn] {
  const [copied, setCopied] = useState<string | null>(null)

  const copy = useCallback<CopyFn>(async (text) => {
    if (!navigator?.clipboard) {
      setCopied(null)
      return false
    }

    try {
      await navigator.clipboard.writeText(text)
      setCopied(text)
      return true
    } catch {
      setCopied(null)
      return false
    }
  }, [])

  return [copied, copy]
}
