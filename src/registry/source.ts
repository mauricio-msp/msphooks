import 'server-only'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

// The code shown on each page is read straight from the hook's own file at
// build time, so the docs never drift from the implementation. Sibling imports
// are rewritten to where the file lands in a consumer project.
export function readHookSource(id: string): string {
  const file = join(process.cwd(), 'src', 'features', id, 'index.ts')
  return readFileSync(file, 'utf8').replaceAll('@/features/', '@/hooks/')
}
