'use client'

import { PanelLeftCloseIcon } from '@/components/icons/panel-left-close'
import { PanelLeftOpenIcon } from '@/components/icons/panel-left-open'
import { useMessages } from '@/components/locale-provider'
import { LoopIcon } from '@/components/loop-icon'
import { Button } from '@/components/ui/button'
import { useSidebar } from '@/components/ui/sidebar'
import { cn } from '@/lib/utils'

/** SidebarTrigger with an animated icon that shows what a click will do. */
export function SidebarToggle({ className }: { className?: string }) {
  const { nav } = useMessages()
  const { toggleSidebar, open, openMobile, isMobile } = useSidebar()
  const isOpen = isMobile ? openMobile : open
  const label = isOpen ? nav.closeMenu : nav.openMenu

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      data-sidebar="trigger"
      data-icon-trigger
      aria-label={label}
      title={label}
      onClick={toggleSidebar}
      className={cn('size-8', className)}
    >
      {isOpen ? (
        <LoopIcon key="close" icon={PanelLeftCloseIcon} period={1000} />
      ) : (
        <LoopIcon key="open" icon={PanelLeftOpenIcon} period={1000} />
      )}
    </Button>
  )
}
