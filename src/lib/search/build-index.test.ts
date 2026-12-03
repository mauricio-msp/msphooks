import { CONCEPT_SECTIONS } from '@/app/concepts/sections'
import { buildSearchIndex } from '@/lib/search/build-index'
import { hookGroups, hooks } from '@/registry'

const index = buildSearchIndex()

describe('buildSearchIndex', () => {
  it('includes the guide pages', () => {
    expect(index).toContainEqual(
      expect.objectContaining({ kind: 'page', title: 'Introdução', href: '/' }),
    )
    expect(index).toContainEqual(
      expect.objectContaining({ kind: 'page', title: 'Conceitos', href: '/concepts/' }),
    )
  })

  it('has one entry per hook with its group label, summary and source', () => {
    const hookEntries = index.filter((e) => e.kind === 'hook')
    expect(hookEntries).toHaveLength(hooks.length)

    for (const group of hookGroups) {
      for (const hook of group.hooks) {
        const found = hookEntries.find((e) => e.title === hook.name)
        expect(found?.href).toBe(`/hooks/${hook.id}/`)
        expect(found?.group).toBe(group.label)
        expect(found?.summary).toBe(hook.summary)
        expect(found?.text).toContain(hook.summary)
        expect(found?.text).toContain(hook.source ?? '')
      }
    }
  })

  it('links concept sections to their anchors', () => {
    for (const section of CONCEPT_SECTIONS) {
      expect(index).toContainEqual(
        expect.objectContaining({
          kind: 'section',
          parent: 'Conceitos',
          href: `/concepts/#${section.id}`,
        }),
      )
    }
    expect(index.some((e) => e.href === '/concepts/#contrato')).toBe(true)
  })

  it('turns notes into #why sections and parameters into #api sections', () => {
    const hook = hooks.find((h) => h.notes.length > 0 && h.parameters?.length)
    if (!hook) throw new Error('fixture: no hook with notes and parameters')

    const note = hook.notes[0]
    expect(index).toContainEqual(
      expect.objectContaining({
        kind: 'section',
        title: note.title,
        parent: hook.name,
        href: `/hooks/${hook.id}/#why`,
      }),
    )

    const param = hook.parameters![0]
    const paramEntry = index.find(
      (e) => e.href === `/hooks/${hook.id}/#api` && e.title === param.name,
    )
    expect(paramEntry?.parent).toBe(hook.name)
    expect(paramEntry?.text).not.toContain('`')
  })

  it('uses unique ids', () => {
    const ids = index.map((e) => e.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})
