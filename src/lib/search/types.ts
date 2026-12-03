export type SearchKind = 'page' | 'hook' | 'section'

export interface SearchEntry {
  id: string
  kind: SearchKind
  title: string
  parent?: string
  summary?: string
  text: string
  href: string
  group: string
}
