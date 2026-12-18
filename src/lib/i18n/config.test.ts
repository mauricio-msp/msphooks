import { alternatesOf, barePath, localize } from '@/lib/i18n/config'

describe('localize', () => {
  it('keeps Portuguese without a prefix and puts English under /en', () => {
    expect(localize('/', 'pt')).toBe('/')
    expect(localize('/', 'en')).toBe('/en/')
    expect(localize('/hooks/use-online/#api', 'en')).toBe('/en/hooks/use-online/#api')
  })

  it('changes the language of a path that already has one', () => {
    expect(localize('/en/concepts/', 'pt')).toBe('/concepts/')
    expect(localize('/en/concepts/', 'en')).toBe('/en/concepts/')
    expect(localize('/en/', 'pt')).toBe('/')
  })

  it('only removes a whole segment', () => {
    expect(barePath('/english/')).toBe('/english/')
  })
})

describe('alternatesOf', () => {
  it('lists both languages and Portuguese as the default', () => {
    expect(alternatesOf('/concepts/', 'en')).toEqual({
      canonical: '/en/concepts/',
      languages: {
        'pt-BR': '/concepts/',
        en: '/en/concepts/',
        'x-default': '/concepts/',
      },
    })
  })
})
