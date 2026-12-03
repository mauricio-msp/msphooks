import { CONCEPT_SECTIONS } from '@/app/concepts/sections'
import type { SearchEntry } from '@/lib/search/types'
import { hookGroups } from '@/registry'

const stripCode = (value: string) => value.replace(/`/g, '')

export function buildSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [
    {
      id: 'page:intro',
      kind: 'page',
      title: 'Introdução',
      text: 'Hooks React para copiar e colar. Por que, como usar, alias',
      href: '/',
      group: 'Páginas',
    },
    {
      id: 'page:concepts',
      kind: 'page',
      title: 'Conceitos',
      text: 'Por que os hooks que leem do navegador são feitos sobre useSyncExternalStore',
      href: '/concepts/',
      group: 'Páginas',
    },
    ...CONCEPT_SECTIONS.map((section) => ({
      id: `concepts:${section.id}`,
      kind: 'section' as const,
      title: section.title,
      parent: 'Conceitos',
      text: section.label,
      href: `/concepts/#${section.id}`,
      group: 'Seções',
    })),
  ]

  for (const group of hookGroups) {
    for (const hook of group.hooks) {
      const base = `/hooks/${hook.id}/`

      entries.push({
        id: `hook:${hook.id}`,
        kind: 'hook',
        title: hook.name,
        summary: hook.summary,
        text: stripCode([hook.summary, hook.source ?? '', ...hook.description].join(' ')),
        href: base,
        group: group.label,
      })

      hook.notes.forEach((note, index) => {
        entries.push({
          id: `note:${hook.id}:${index}`,
          kind: 'section',
          title: note.title,
          parent: hook.name,
          text: stripCode(note.body),
          href: `${base}#why`,
          group: 'Seções',
        })
      })

      hook.parameters?.forEach((param, index) => {
        entries.push({
          id: `param:${hook.id}:${index}`,
          kind: 'section',
          title: param.name,
          parent: hook.name,
          text: stripCode(`${param.type} ${param.description}`),
          href: `${base}#api`,
          group: 'Seções',
        })
      })
    }
  }

  return entries
}
