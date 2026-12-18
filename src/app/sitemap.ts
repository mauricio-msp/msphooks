import type { MetadataRoute } from 'next'
import { alternatesOf, locales, localize } from '@/lib/i18n/config'
import { SITE_URL } from '@/lib/site'
import { hooks } from '@/registry'

export const dynamic = 'force-static'

const PAGES = [
  { path: '/', changeFrequency: 'weekly', priority: 1 },
  { path: '/concepts/', changeFrequency: 'monthly', priority: 0.8 },
  ...hooks.map((hook) => ({
    path: `/hooks/${hook.id}/`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  })),
] as const

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return PAGES.flatMap(({ path, ...page }) =>
    locales.map((locale) => ({
      ...page,
      url: `${SITE_URL}${localize(path, locale)}`,
      lastModified,
      alternates: {
        languages: Object.fromEntries(
          Object.entries(alternatesOf(path, locale).languages).map(([tag, href]) => [
            tag,
            `${SITE_URL}${href}`,
          ]),
        ),
      },
    })),
  )
}
