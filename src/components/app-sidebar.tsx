'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ComponentProps } from 'react'
import { GETTING_STARTED_ICON, GROUP_ICONS, ICON_PERIOD } from '@/components/group-icons'
import { LogoMark } from '@/components/logo-mark'
import { type AnimatedIcon, LoopIcon } from '@/components/loop-icon'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
  useSidebar,
} from '@/components/ui/sidebar'
import type { HookCategory } from '@/registry'

/** Only what the nav needs, so the full docs data never reaches the client. */
export interface NavGroup {
  category: HookCategory
  label: string
  hooks: { id: string; name: string }[]
}

const GUIDES = [
  { href: '/', label: 'Introdução' },
  { href: '/concepts/', label: 'Conceitos' },
]

function SectionLabel({
  icon,
  period,
  children,
}: {
  icon: AnimatedIcon
  period?: number
  children: string
}) {
  return (
    <SidebarGroupLabel className="gap-2 text-[13px] font-semibold text-sidebar-foreground">
      <LoopIcon icon={icon} period={period} className="text-primary" />
      {children}
    </SidebarGroupLabel>
  )
}

export function AppSidebar({
  groups,
  ...props
}: ComponentProps<typeof Sidebar> & { groups: NavGroup[] }) {
  const pathname = usePathname()
  const { setOpenMobile, isMobile } = useSidebar()
  const total = groups.reduce((sum, group) => sum + group.hooks.length, 0)

  // Static export uses trailing slashes; compare without them.
  const strip = (path: string) => path.replace(/\/$/, '') || '/'
  const isActive = (href: string) => strip(pathname) === strip(href)
  const closeOnMobile = () => {
    if (isMobile) setOpenMobile(false)
  }

  return (
    <Sidebar {...props}>
      {/* Same height as the page header (h-14) so both bottom borders line up. */}
      <SidebarHeader className="h-14 shrink-0 justify-center border-b py-0">
        <Link
          href="/"
          onClick={closeOnMobile}
          data-logo-trigger
          className="flex items-center gap-2.5 px-2"
        >
          <LogoMark />
          <span className="flex flex-col leading-tight">
            <span className="font-mono text-sm font-semibold">@msp/hooks</span>
            <span className="text-xs text-muted-foreground">Hooks React para copiar</span>
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent className="overflow-hidden">
        <ScrollArea className="h-full">
          <SidebarGroup data-icon-trigger>
            <SectionLabel icon={GETTING_STARTED_ICON}>Primeiros passos</SectionLabel>
            <SidebarMenu>
              {GUIDES.map((guide) => (
                <SidebarMenuItem key={guide.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(guide.href)}
                    className="pl-8 text-[13px]"
                  >
                    <Link href={guide.href} onClick={closeOnMobile}>
                      {guide.label}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>

          <SidebarSeparator className="my-2" />
          <div className="flex items-baseline justify-between px-4 pt-2 pb-1">
            <span className="text-[13px] font-semibold text-sidebar-foreground">Hooks</span>
            <span className="text-[13px] text-muted-foreground tabular-nums">{total}</span>
          </div>

          {groups.map((group) => (
            <SidebarGroup key={group.category} data-icon-trigger className="py-1">
              <SectionLabel icon={GROUP_ICONS[group.category]} period={ICON_PERIOD[group.category]}>
                {group.label}
              </SectionLabel>
              <SidebarMenu>
                {group.hooks.map((hook) => {
                  const href = `/hooks/${hook.id}/`
                  return (
                    <SidebarMenuItem key={hook.id}>
                      <SidebarMenuButton
                        asChild
                        size="sm"
                        isActive={isActive(href)}
                        className="pl-8 font-mono text-[13px]"
                      >
                        <Link href={href} onClick={closeOnMobile}>
                          {hook.name}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroup>
          ))}
        </ScrollArea>
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  )
}
