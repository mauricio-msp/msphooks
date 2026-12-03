import { MspBadge } from '@/components/msp-badge'
import { AUTHOR } from '@/lib/site'

// Static export: the year is fixed at build time.
const YEAR = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 p-6 text-sm text-muted-foreground sm:flex-row">
        <p>
          © {YEAR} {AUTHOR.name}
        </p>
        <MspBadge href={AUTHOR.url} />
      </div>
    </footer>
  )
}
