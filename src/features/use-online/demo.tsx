'use client'

import { Wifi, WifiOff } from 'lucide-react'
import { DemoNote } from '@/components/demo-note'
import { useCopy } from '@/components/locale-provider'
import { cn } from '@/lib/utils'
import { useOnline } from './index'

const COPY = {
  pt: {
    online: 'Conectado',
    offline: 'Sem conexão',
    saved: 'Suas alterações são salvas automaticamente.',
    later: 'As alterações serão sincronizadas quando você voltar a ficar online.',
    note: 'Desative a rede (DevTools → Network → Offline) para ver o banner reagir em tempo real.',
  },
  en: {
    online: 'Connected',
    offline: 'No connection',
    saved: 'Your changes are saved automatically.',
    later: 'Your changes will sync when you are back online.',
    note: 'Turn the network off (DevTools → Network → Offline) to see the banner react in real time.',
  },
}

export function Demo() {
  const copy = useCopy(COPY)
  const online = useOnline()

  return (
    <div className="space-y-3">
      {/* A realistic connectivity banner: the kind you'd show to warn the user
          that actions won't sync until they're back online. */}
      <div
        role="status"
        aria-live="polite"
        data-online={online}
        className={cn(
          'flex items-center gap-3 rounded-lg border p-3 transition-colors',
          'data-[online=true]:border-success/30 data-[online=true]:bg-success/10 data-[online=true]:text-success',
          'data-[online=false]:border-destructive/30 data-[online=false]:bg-destructive/10 data-[online=false]:text-destructive',
        )}
      >
        {online ? <Wifi className="size-5 shrink-0" /> : <WifiOff className="size-5 shrink-0" />}
        <div className="text-sm">
          <p className="font-medium text-foreground">{online ? copy.online : copy.offline}</p>
          <p className="text-muted-foreground">{online ? copy.saved : copy.later}</p>
        </div>
      </div>
      <DemoNote text={copy.note} />
    </div>
  )
}
