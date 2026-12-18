export const locales = ['pt', 'en'] as const

export type Locale = (typeof locales)[number]

export const DEFAULT_LOCALE: Locale = 'pt'

export const localeNames: Record<Locale, string> = { pt: 'Português', en: 'English' }

export const languageTags: Record<Locale, string> = { pt: 'pt-BR', en: 'en' }

export const openGraphLocales: Record<Locale, string> = { pt: 'pt_BR', en: 'en_US' }

export function barePath(path: string) {
  const [, first, ...rest] = path.split('/')

  return locales.some((locale) => locale === first) ? `/${rest.join('/')}` : path
}

export function localize(path: string, locale: Locale) {
  const bare = barePath(path)

  return locale === DEFAULT_LOCALE ? bare : `/${locale}${bare}`
}

export const alternatesOf = (path: string, locale: Locale) => ({
  canonical: localize(path, locale),
  languages: {
    ...Object.fromEntries(locales.map((item) => [languageTags[item], localize(path, item)])),
    'x-default': localize(path, DEFAULT_LOCALE),
  },
})
