import { messages } from '@/lib/i18n/messages'
import { groupByKind, normalize, searchEntries } from '@/lib/search/search'
import type { SearchEntry } from '@/lib/search/types'

function entry(partial: Partial<SearchEntry> & Pick<SearchEntry, 'id' | 'title'>): SearchEntry {
  return { kind: 'hook', text: '', href: `/${partial.id}/`, group: 'Hooks', ...partial }
}

const ENTRIES: SearchEntry[] = [
  entry({ id: 'local', title: 'useLocalStorage', text: 'Persiste estado no local storage' }),
  entry({ id: 'session', title: 'useSessionStorage', text: 'Persiste estado no session storage' }),
  entry({ id: 'principios', kind: 'section', title: 'Princípios', parent: 'Conceitos', text: '' }),
  entry({ id: 'online', title: 'useOnline', text: 'navigator.onLine' }),
  entry({ id: 'note', kind: 'section', title: 'Online primeiro', parent: 'useHash', text: '' }),
  entry({ id: 'text-only', title: 'useIdle', text: 'detecta usuário online parado' }),
]

describe('normalize', () => {
  it('removes accents, lowercases and trims', () => {
    expect(normalize('  Princípios ÚTEIS ')).toBe('principios uteis')
  })
})

describe('searchEntries', () => {
  it('returns nothing for an empty query', () => {
    expect(searchEntries(ENTRIES, '   ')).toEqual([])
  })

  it('ignores accents and case', () => {
    expect(searchEntries(ENTRIES, 'PRINCIPIOS').map((e) => e.id)).toEqual(['principios'])
  })

  it('requires every term to match', () => {
    expect(searchEntries(ENTRIES, 'local storage').map((e) => e.id)).toEqual(['local'])
  })

  it('ranks pages and hooks before sections, then title prefix, title match, text match', () => {
    expect(searchEntries(ENTRIES, 'online').map((e) => e.id)).toEqual([
      'online',
      'text-only',
      'note',
    ])
  })

  it('matches the parent label', () => {
    expect(searchEntries(ENTRIES, 'conceitos princ').map((e) => e.id)).toEqual(['principios'])
  })

  it('respects the limit', () => {
    expect(searchEntries(ENTRIES, 'use', 2)).toHaveLength(2)
  })
})

describe('groupByKind', () => {
  it('keeps pages, hooks and sections in a fixed order whatever the rank', () => {
    const ranked = searchEntries(
      [
        entry({ id: 'sec', kind: 'section', title: 'Storage pode falhar', parent: 'useX' }),
        entry({ id: 'hook', title: 'useLocalStorage' }),
        entry({ id: 'page', kind: 'page', title: 'Introdução', text: 'storage' }),
      ],
      'storage',
    )

    expect(
      groupByKind(ranked, messages.pt.search.kinds).map(([name, items]) => [
        name,
        items.map((e) => e.id),
      ]),
    ).toEqual([
      ['Páginas', ['page']],
      ['Hooks', ['hook']],
      ['Seções', ['sec']],
    ])
  })
})

describe('kind priority', () => {
  it('keeps text-only hook matches ahead of section title matches when the limit cuts', () => {
    const sections = Array.from({ length: 5 }, (_, i) =>
      entry({ id: `sec${i}`, kind: 'section', title: `valor ${i}`, parent: 'useX' }),
    )
    const hook = entry({ id: 'hook', title: 'useIdle', text: 'valor parado' })

    expect(searchEntries([...sections, hook], 'valor', 3).map((e) => e.id)).toEqual([
      'hook',
      'sec0',
      'sec1',
    ])
  })
})
