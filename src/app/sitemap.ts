import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'
import { hooks } from '@/registry'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/concepts/`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    ...hooks.map((hook) => ({
      url: `${SITE_URL}/hooks/${hook.id}/`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
