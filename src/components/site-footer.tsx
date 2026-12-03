import { MspSignature } from '@/components/msp-signature'
import { AUTHOR } from '@/lib/site'

// Static export: the year is fixed at build time.
const YEAR = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-6 text-muted-foreground text-sm sm:flex-row">
        <p>
          © {YEAR} {AUTHOR.name}
        </p>
        <a
          href={AUTHOR.url}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 rounded-md outline-offset-4 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
        >
          <span className="text-xs">desenvolvido por</span>
          <MspSignature className="w-40" />
        </a>
      </div>
    </footer>
  )
}
