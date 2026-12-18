import { Star } from 'lucide-react'
import { getStars } from '@/lib/github'
import { languageTags, type Locale } from '@/lib/i18n/config'
import { messages } from '@/lib/i18n/messages'
import { REPO_URL } from '@/lib/site'

export async function GitHubLink({ locale }: { locale: Locale }) {
  const stars = await getStars()
  const compact = new Intl.NumberFormat(languageTags[locale], { notation: 'compact' })

  return (
    <a
      href={REPO_URL}
      target="_blank"
      rel="noreferrer"
      className="flex h-9 shrink-0 items-center gap-2 rounded-full border px-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className="size-4">
        <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
      </svg>

      <span className="sr-only">GitHub</span>

      {stars !== null && (
        <span className="hidden items-center gap-1 tabular-nums sm:inline-flex">
          <Star aria-hidden className="size-3.5 fill-brand-icon text-brand-icon" />
          {compact.format(stars)}
          <span className="sr-only">{messages[locale].site.stars}</span>
        </span>
      )}
    </a>
  )
}
