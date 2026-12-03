import { BookTextIcon } from '@/components/icons/book-text'
import { CursorClickIcon } from '@/components/icons/cursor-click'
import { DatabaseBackupIcon } from '@/components/icons/database-backup'
import { EarthIcon } from '@/components/icons/earth'
import { LayoutPanelTopIcon } from '@/components/icons/layout-panel-top'
import { SlidersHorizontalIcon } from '@/components/icons/sliders-horizontal'
import { TimerIcon } from '@/components/icons/timer'
import type { AnimatedIcon } from '@/components/loop-icon'
import type { HookCategory } from '@/registry/types'

export const GETTING_STARTED_ICON: AnimatedIcon = BookTextIcon

export const GROUP_ICONS: Record<HookCategory, AnimatedIcon> = {
  browser: EarthIcon,
  layout: LayoutPanelTopIcon,
  storage: DatabaseBackupIcon,
  state: SlidersHorizontalIcon,
  timing: TimerIcon,
  events: CursorClickIcon,
}

/** cursor-click waits 1.3s before its click burst, so it needs a longer run. */
export const ICON_PERIOD: Partial<Record<HookCategory, number>> = {
  events: 2000,
}
