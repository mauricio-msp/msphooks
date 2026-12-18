import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteDocument } from '@/components/site-document'
import { SITE_NAME, SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `Página não encontrada | ${SITE_NAME}`,
  robots: { index: false },
}

const LINK = 'font-medium text-primary underline underline-offset-4'

export default function NotFound() {
  return (
    <SiteDocument locale="pt" path="/">
      <div className="mx-auto max-w-md space-y-3 px-6 py-24 text-center">
        <h1 className="text-2xl font-semibold">Página não encontrada</h1>
        <p className="text-muted-foreground">
          Esse endereço não existe.{' '}
          <Link href="/" className={LINK}>
            Voltar para o início
          </Link>
          .
        </p>
        <p lang="en" className="text-muted-foreground">
          This page does not exist.{' '}
          <Link href="/en/" className={LINK}>
            Go to the home page
          </Link>
          .
        </p>
      </div>
    </SiteDocument>
  )
}
