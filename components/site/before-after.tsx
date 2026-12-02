'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { MoveHorizontal } from 'lucide-react'

export function BeforeAfter() {
  const [pos, setPos] = useState(50)
  const frame = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const moveTo = (clientX: number) => {
    const rect = frame.current?.getBoundingClientRect()
    if (!rect) return
    setPos(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)))
  }

  return (
    <section
      id="before-after"
      className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-12 md:px-10 md:py-28"
    >
      <div className="flex flex-col gap-5 md:col-span-4 md:justify-center">
        <p className="text-xs uppercase tracking-[0.2em] text-primary">Before &amp; after</p>
        <h2 className="font-display text-4xl font-medium tracking-[-0.03em] text-balance md:text-5xl">
          A tired patio, brought back.
        </h2>
        <p className="leading-relaxed text-muted-foreground">
          Twenty years of weeds and lifted stone on a Georgian Bay property. We raked every joint by hand, reset the
          loose stones on fresh screenings and swept the field tight. Drag to compare.
        </p>
      </div>

      <div className="flex flex-col gap-3 md:col-span-8">
        <div
          ref={frame}
          className="relative aspect-[4/3] cursor-ew-resize touch-none overflow-hidden rounded-md select-none"
          onPointerDown={(e) => {
            dragging.current = true
            e.currentTarget.setPointerCapture(e.pointerId)
            moveTo(e.clientX)
          }}
          onPointerMove={(e) => dragging.current && moveTo(e.clientX)}
          onPointerUp={() => (dragging.current = false)}
          onPointerCancel={() => (dragging.current = false)}
        >
          <Image
            src="/work/24.jpg"
            alt="After: flagstone patio washed clean with tight joints and a stacked stone wall"
            fill
            sizes="(min-width: 768px) 60vw, 100vw"
            className="object-cover"
            draggable={false}
          />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <Image
              src="/work/40.jpg"
              alt="Before: the same flagstone patio covered in weeds and debris"
              fill
              sizes="(min-width: 768px) 60vw, 100vw"
              className="object-cover"
              draggable={false}
            />
          </div>
          <span className="absolute top-3 left-3 rounded-sm bg-foreground/80 px-2 py-1 text-xs text-card">Before</span>
          <span className="absolute top-3 right-3 rounded-sm bg-primary px-2 py-1 text-xs text-primary-foreground">After</span>
          <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
            <div className="absolute inset-y-0 -ml-px w-0.5 bg-card" />
            <div className="absolute top-1/2 -ml-5 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-card text-foreground shadow-md">
              <MoveHorizontal className="size-4" aria-hidden="true" />
            </div>
          </div>
        </div>
        <label className="flex items-center gap-3 text-sm text-muted-foreground">
          <span className="sr-only">Compare before and after</span>
          <span aria-hidden="true">Before</span>
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(pos)}
            onChange={(e) => setPos(Number(e.target.value))}
            className="w-full accent-[var(--primary)]"
          />
          <span aria-hidden="true">After</span>
        </label>
      </div>
    </section>
  )
}
