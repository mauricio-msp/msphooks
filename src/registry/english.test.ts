import { getHook, hooks } from '@/registry'
import { englishTexts } from '@/registry/english'

const keysOf = (items: { name: string }[] = []) => items.map(({ name }) => name).sort()

describe.each(hooks.map((hook) => [hook.id, hook] as const))('%s in English', (id, hook) => {
  const text = englishTexts[id]

  it('has a text for every part of the documentation', () => {
    expect(text.description).toHaveLength(hook.description.length)
    expect(text.notes).toHaveLength(hook.notes.length)
    expect(Object.keys(text.parameters ?? {}).sort()).toEqual(keysOf(hook.parameters))
    expect(Object.keys(text.typeAliases ?? {}).sort()).toEqual(keysOf(hook.typeAliases))

    for (const alias of hook.typeAliases ?? []) {
      expect(Object.keys(text.typeAliases![alias.name].fields).sort()).toEqual(keysOf(alias.fields))
    }
  })

  it('has no Portuguese left', () => {
    expect(JSON.stringify(getHook(id, 'en'))).not.toMatch(/[ãõáéíóúâêôç]/i)
  })
})
