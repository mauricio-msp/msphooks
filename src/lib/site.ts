import type { Metadata } from 'next'
import { alternatesOf, type Locale, localize, openGraphLocales } from '@/lib/i18n/config'
import { messages } from '@/lib/i18n/messages'

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://msphooks.vercel.app').replace(
  /\/$/,
  '',
)

export const SITE_NAME = '@msp/hooks'

export const AUTHOR = { name: 'Maurício Porfírio', url: 'https://github.com/mauricio-msp' }

export const REPOSITORY = 'mauricio-msp/msphooks'

export const REPO_URL = `https://github.com/${REPOSITORY}`

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID

export const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION

export function pageMetadata({
  locale,
  title,
  description,
  path,
  type = 'website',
  image = '/opengraph-image',
}: {
  locale: Locale
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
  image?: string
}): Metadata {
  const fullTitle = path === '/' ? title : `${title} | ${SITE_NAME}`
  const images = [localize(image, locale)]

  return {
    title,
    description,
    alternates: alternatesOf(path, locale),
    openGraph: {
      type,
      url: localize(path, locale),
      siteName: SITE_NAME,
      locale: openGraphLocales[locale],
      title: fullTitle,
      description,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images,
    },
  }
}

const KEYWORDS: Record<Locale, string[]> = {
  pt: ['hooks react', 'copiar e colar'],
  en: ['copy and paste', 'react hooks library'],
}

export function siteMetadata(locale: Locale): Metadata {
  const { title, description } = messages[locale].site
  const homeTitle = `${SITE_NAME} · ${title}`

  return {
    ...pageMetadata({ locale, title: homeTitle, description, path: '/' }),
    metadataBase: new URL(SITE_URL),
    title: { default: homeTitle, template: `%s | ${SITE_NAME}` },
    applicationName: SITE_NAME,
    authors: [AUTHOR],
    creator: AUTHOR.name,
    keywords: [
      'react hooks',
      'typescript',
      'useSyncExternalStore',
      'next.js',
      'custom hooks',
      ...KEYWORDS[locale],
    ],
    robots: { index: true, follow: true },
    verification: GOOGLE_SITE_VERIFICATION ? { google: GOOGLE_SITE_VERIFICATION } : undefined,
  }
}

export function jsonLd(data: Record<string, unknown>) {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
