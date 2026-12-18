import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const OG_SIZE = { width: 1200, height: 630 }

const GRID =
  'linear-gradient(to right, rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.05) 1px, transparent 1px)'

export async function renderOg({ title, subtitle }: { title: string; subtitle: string }) {
  const icon = await readFile(join(process.cwd(), 'src/app/icon.svg'), 'base64')

  return new ImageResponse(
    <div
      tw="flex h-full w-full flex-col justify-between bg-[#0f1420] p-[72px] text-[#f1f3f8]"
      style={{ backgroundImage: GRID, backgroundSize: '64px 64px' }}
    >
      <div tw="flex items-center text-[34px] font-bold">
        <img src={`data:image/svg+xml;base64,${icon}`} alt="" width={64} height={64} tw="mr-5" />
        @msp/hooks
      </div>

      <div tw="flex flex-col">
        <div tw="text-[88px] font-bold leading-none tracking-[-3px]">{title}</div>
        <div tw="mt-8 text-[38px] leading-tight text-[#a9b4cc]">{subtitle}</div>
      </div>

      <div tw="flex text-[26px] text-[#7f8aa3]">
        React · TypeScript · useSyncExternalStore · Copie e cole
      </div>
    </div>,
    OG_SIZE,
  )
}
