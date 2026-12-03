'use client'

import { Webhook } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

/** Starting speed and how fast it grows while hovered, in degrees per second. */
const START_SPEED = 240
const ACCELERATION = 540
const MAX_SPEED = 2160
/** The webhook glyph has threefold symmetry: any multiple of 120° looks at rest. */
const REST_STEP = 120

const easeOutCubic = (t: number) => 1 - (1 - t) ** 3

/**
 * The logo spins while the pointer is over its trigger (closest
 * `data-logo-trigger` ancestor), faster the longer it stays. On leave it
 * decelerates and lands on the next rest angle instead of stopping askew.
 */
export function LogoMark({ className }: { className?: string }) {
  const spinRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const spin = spinRef.current
    if (!spin) return
    const trigger = spin.closest<HTMLElement>('[data-logo-trigger]') ?? spin
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    let frame = 0
    let angle = 0
    let speed = 0
    let last = 0

    const paint = () => {
      spin.style.transform = `rotate(${angle}deg)`
    }

    const accelerate = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      speed = Math.min(speed + ACCELERATION * dt, MAX_SPEED)
      angle += speed * dt
      paint()
      frame = requestAnimationFrame(accelerate)
    }

    const settle = () => {
      if (speed === 0) return
      const from = angle
      // Distance an ease-out curve needs to start at the current speed, rounded
      // up to the next rest angle.
      const to = Math.ceil((from + speed * 0.35) / REST_STEP) * REST_STEP
      const duration = Math.min(Math.max((3 * (to - from)) / speed, 0.3), 1.6) * 1000
      const start = performance.now()
      speed = 0

      const step = (now: number) => {
        const t = Math.min((now - start) / duration, 1)
        angle = from + (to - from) * easeOutCubic(t)
        paint()
        if (t < 1) frame = requestAnimationFrame(step)
        else angle %= 360
      }
      frame = requestAnimationFrame(step)
    }

    const enter = () => {
      if (reduceMotion.matches) return
      cancelAnimationFrame(frame)
      angle %= 360
      speed = Math.max(speed, START_SPEED)
      last = performance.now()
      frame = requestAnimationFrame(accelerate)
    }
    const leave = () => {
      cancelAnimationFrame(frame)
      settle()
    }

    trigger.addEventListener('pointerenter', enter)
    trigger.addEventListener('pointerleave', leave)
    return () => {
      trigger.removeEventListener('pointerenter', enter)
      trigger.removeEventListener('pointerleave', leave)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <span
      className={cn(
        'flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground',
        className,
      )}
    >
      <span ref={spinRef} className="flex will-change-transform">
        <Webhook className="size-[18px]" aria-hidden />
      </span>
    </span>
  )
}
