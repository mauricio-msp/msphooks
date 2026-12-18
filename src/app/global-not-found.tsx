import type { Metadata } from 'next'
import Link from 'next/link'
import { HooksLogo } from '@/components/hooks-logo'
import { SiteDocument } from '@/components/site-document'
import { Button } from '@/components/ui/button'
import { SITE_NAME, SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `Página não encontrada | ${SITE_NAME}`,
  robots: { index: false },
}

export default function NotFound() {
  return (
    <SiteDocument locale="pt" path="/">
      <div className="flex min-h-[calc(100svh-8rem-1px)] flex-col items-center justify-center px-6 py-16 text-center">
        <HooksLogo className="h-20" />
        <p className="brand-text mt-6 font-mono text-8xl leading-none font-bold tracking-tight sm:text-9xl">
          404
        </p>
        <h1 className="mt-6 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
          Este hook não devolveu nenhuma página
        </h1>
        <p className="mt-3 max-w-md text-balance text-muted-foreground">
          O endereço não existe ou mudou de lugar.
        </p>
        <p lang="en" className="mt-1 max-w-md text-sm text-balance text-muted-foreground">
          This page does not exist or has moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href="/">Voltar ao início</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/en/" lang="en">
              English home page
            </Link>
          </Button>
        </div>
      </div>
    </SiteDocument>
  )
}
