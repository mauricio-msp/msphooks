import { BorderBeam } from '@/components/border-beam'
import type { Locale } from '@/lib/i18n/config'
import { messages } from '@/lib/i18n/messages'
import { AUTHOR } from '@/lib/site'

const SIGNATURE = '</msp>'

export function MspBadge({ locale }: { locale: Locale }) {
  return (
    <a
      href={AUTHOR.url}
      target="_blank"
      rel="noreferrer"
      className="relative inline-flex h-6 items-center rounded-full border bg-background px-2.5 text-xs"
    >
      <span className="inline-flex text-shine items-center gap-1">
        <span>{messages[locale].site.builtBy}</span>
        <span className="font-mono font-semibold">{SIGNATURE}</span>
      </span>

      <span className="sr-only">Maurício de Souza Porfírio</span>

      <BorderBeam />
    </a>
  )
}
