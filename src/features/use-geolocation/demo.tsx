'use client'

import { useState } from 'react'
import { DemoNote } from '@/components/demo-note'
import { useCopy } from '@/components/locale-provider'
import { Button } from '@/components/ui/button'
import { useGeolocation } from './index'

const COPY = {
  pt: {
    unsupported: 'Geolocation API não suportada.',
    error: 'Erro',
    waiting: 'Aguardando posição…',
    accuracy: 'precisão',
    request: 'Solicitar localização',
    note: 'Loading, coordenadas e erro vêm de um único store com snapshot cacheado.',
  },
  en: {
    unsupported: 'The Geolocation API is not supported.',
    error: 'Error',
    waiting: 'Waiting for the position…',
    accuracy: 'accuracy',
    request: 'Ask for location',
    note: 'Loading, coordinates and error come from a single store with a cached snapshot.',
  },
}

function Readout() {
  const copy = useCopy(COPY)
  const { supported, loading, latitude, longitude, accuracy, error } = useGeolocation()

  if (!supported) {
    return <DemoNote text={copy.unsupported} />
  }

  if (error) {
    return (
      <p role="status" aria-live="polite" className="text-sm text-destructive">
        {copy.error}: {error.message}
      </p>
    )
  }

  if (loading) {
    return (
      <p role="status" aria-live="polite" className="text-sm text-muted-foreground">
        {copy.waiting}
      </p>
    )
  }

  return (
    <div role="status" aria-live="polite">
      <dl className="grid grid-cols-2 gap-2 font-mono text-sm">
        <div>
          <dt className="text-xs text-muted-foreground">latitude</dt>
          <dd className="tabular-nums">{latitude?.toFixed(5)}</dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">longitude</dt>
          <dd className="tabular-nums">{longitude?.toFixed(5)}</dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">{copy.accuracy}</dt>
          <dd className="tabular-nums">{accuracy?.toFixed(0)} m</dd>
        </div>
      </dl>
    </div>
  )
}

export function Demo() {
  const copy = useCopy(COPY)
  // The hook starts watching as soon as it mounts (and prompts for permission),
  // so we gate it behind a button instead of triggering on page load.
  const [active, setActive] = useState(false)

  return (
    <div className="space-y-3">
      {active ? (
        <Readout />
      ) : (
        <Button size="sm" onClick={() => setActive(true)}>
          {copy.request}
        </Button>
      )}
      <DemoNote text={copy.note} />
    </div>
  )
}
