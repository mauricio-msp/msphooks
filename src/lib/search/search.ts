import type { SearchEntry, SearchKind } from '@/lib/search/types'

export function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim()
}

function score(entry: SearchEntry, terms: string[]): number {
  const title = normalize(entry.title)
  const haystack = normalize(`${entry.title} ${entry.parent ?? ''} ${entry.text}`)

  if (!terms.every((term) => haystack.includes(term))) return 0

  const bare = title.replace(/^use/, '')
  const prefix = title.startsWith(terms[0]) || bare.startsWith(terms[0])
  const base = prefix ? 3 : terms.some((term) => title.includes(term)) ? 2 : 1

  return entry.kind === 'section' ? base : base + 10
}

export function searchEntries(entries: SearchEntry[], query: string, limit = 30): SearchEntry[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean)

  if (terms.length === 0) return []

  return entries
    .map((entry) => ({ entry, score: score(entry, terms) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.entry)
}

const KIND_ORDER: [SearchKind, string][] = [
  ['page', 'Páginas'],
  ['hook', 'Hooks'],
  ['section', 'Seções'],
]

export function groupByKind(entries: SearchEntry[]): [string, SearchEntry[]][] {
  return KIND_ORDER.map(([kind, label]): [string, SearchEntry[]] => [
    label,
    entries.filter((entry) => entry.kind === kind),
  ]).filter(([, items]) => items.length > 0)
}
