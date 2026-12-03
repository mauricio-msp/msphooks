'use client'

import { Wifi, WifiOff } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useOnline } from './index'

export function Demo() {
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
          <p className="font-medium text-foreground">{online ? 'Conectado' : 'Sem conexão'}</p>
          <p className="text-muted-foreground">
            {online
              ? 'Suas alterações são salvas automaticamente.'
              : 'As alterações serão sincronizadas quando você voltar a ficar online.'}
          </p>
        </div>
      </div>
      <p className="text-sm text-muted-foreground">
        Desative a rede (DevTools → Network → Offline) para ver o banner reagir em tempo real.
      </p>
    </div>
  )
}
