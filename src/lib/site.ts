import type { Metadata } from 'next'

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://msphooks.vercel.app').replace(
  /\/$/,
  '',
)

export const SITE_NAME = '@msp/hooks'

export const SITE_DESCRIPTION =
  'Hooks React em TypeScript feitos sobre useSyncExternalStore. Sem pacote: copie o arquivo e ele é seu.'

export const AUTHOR = { name: 'Maurício Porfírio', url: 'https://github.com/mauricio-msp' }

export const REPOSITORY = 'mauricio-msp/msphooks'

export const REPO_URL = `https://github.com/${REPOSITORY}`

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID

export const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION

export function pageMetadata({
  title,
  description,
  path,
  type = 'website',
  image = '/opengraph-image',
}: {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
  image?: string
}): Metadata {
  const fullTitle = path === '/' ? title : `${title} | ${SITE_NAME}`

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: SITE_NAME,
      locale: 'pt_BR',
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
    },
  }
}

export function jsonLd(data: Record<string, unknown>) {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
