'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useGeolocation } from './index'

function Readout() {
  const { supported, loading, latitude, longitude, accuracy, error } = useGeolocation()

  if (!supported) {
    return <p className="text-muted-foreground text-sm">Geolocation API não suportada.</p>
  }

  if (error) {
    return (
      <p role="status" aria-live="polite" className="text-destructive text-sm">
        Erro: {error.message}
      </p>
    )
  }

  if (loading) {
    return (
      <p role="status" aria-live="polite" className="text-muted-foreground text-sm">
        Aguardando posição…
      </p>
    )
  }

  return (
    <div role="status" aria-live="polite">
      <dl className="grid grid-cols-2 gap-2 font-mono text-sm">
        <div>
          <dt className="text-muted-foreground text-xs">latitude</dt>
          <dd className="tabular-nums">{latitude?.toFixed(5)}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground text-xs">longitude</dt>
          <dd className="tabular-nums">{longitude?.toFixed(5)}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground text-xs">precisão</dt>
          <dd className="tabular-nums">{accuracy?.toFixed(0)} m</dd>
        </div>
      </dl>
    </div>
  )
}

export function Demo() {
  // The hook starts watching as soon as it mounts (and prompts for permission),
  // so we gate it behind a button instead of triggering on page load.
  const [active, setActive] = useState(false)

  return (
    <div className="space-y-3">
      {active ? (
        <Readout />
      ) : (
        <Button size="sm" onClick={() => setActive(true)}>
          Solicitar localização
        </Button>
      )}
      <p className="text-muted-foreground text-sm">
        Loading, coordenadas e erro vêm de um único store com snapshot cacheado.
      </p>
    </div>
  )
}
