import { conceptsDescription, conceptSections } from '@/lib/concepts'
import { type Locale, localize } from '@/lib/i18n/config'
import { messages } from '@/lib/i18n/messages'
import type { SearchEntry } from '@/lib/search/types'
import { getHookGroups } from '@/registry'

const stripCode = (value: string) => value.replace(/`/g, '')

export function buildSearchIndex(locale: Locale): SearchEntry[] {
  const { nav, search } = messages[locale]
  const entries: SearchEntry[] = [
    {
      id: 'page:intro',
      kind: 'page',
      title: nav.introduction,
      text: search.introduction,
      href: localize('/', locale),
      group: search.kinds.page,
    },
    {
      id: 'page:concepts',
      kind: 'page',
      title: nav.concepts,
      text: conceptsDescription[locale],
      href: localize('/concepts/', locale),
      group: search.kinds.page,
    },
    ...Object.values(conceptSections[locale]).map((section) => ({
      id: `concepts:${section.id}`,
      kind: 'section' as const,
      title: section.title,
      parent: nav.concepts,
      text: section.label,
      href: localize(`/concepts/#${section.id}`, locale),
      group: search.kinds.section,
    })),
  ]

  for (const group of getHookGroups(locale)) {
    for (const hook of group.hooks) {
      const base = localize(`/hooks/${hook.id}/`, locale)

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
          group: search.kinds.section,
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
          group: search.kinds.section,
        })
      })
    }
  }

  return entries
}
