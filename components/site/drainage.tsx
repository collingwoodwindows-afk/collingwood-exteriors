'use client'

import { useState } from 'react'
import Image from 'next/image'

const layers = [
  { name: 'Sod and topsoil', depth: '0 to 100 mm', h: 'h-12', tone: 'bg-[#4c5a3a]', note: 'Cut and rolled back, then relaid so the lawn closes over the line within a season.' },
  { name: 'Washed river stone', depth: '100 to 200 mm', h: 'h-12', tone: 'bg-[#9a948a]', note: 'Where the drain runs along a bed or patio edge, a visible stone cap catches surface water before it soaks in.' },
  { name: 'Non-woven filter fabric', depth: 'Wraps the trench', h: 'h-2', tone: 'bg-[#d8d4cc]', note: 'Keeps the Georgian Bay clay from silting up the stone. Skip it and the drain clogs in three to five years.' },
  { name: 'Clear crushed stone', depth: '200 to 500 mm', h: 'h-24', tone: 'bg-[#6f6c67]', note: 'No fines, so water moves freely to the pipe. We bed and surround the pipe, never just drop it in.' },
  { name: 'Perforated pipe', depth: '100 mm, 1% fall', h: 'h-6', tone: 'bg-[#14191c]', note: 'Holes down, set on a laser-checked 1% fall to daylight or a dry well. Every run is hose-tested before backfill.' },
  { name: 'Native clay', depth: 'Undisturbed', h: 'h-16', tone: 'bg-[#7a5a3e]', note: 'Shaped to slope toward the pipe so water has nowhere to sit.' },
]

const fixes = ['Wet basements and foundation seepage', 'Pooling on lawns and patios', 'Downspouts dumping at the wall', 'Ice sheets on walks and drives']

export function Drainage() {
  const [active, setActive] = useState(3)

  return (
    <section id="drainage" className="border-t bg-card">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-primary">Drainage</p>
          <h2 className="mt-4 font-display text-4xl font-medium tracking-[-0.03em] text-balance md:text-6xl">
            Stone only lasts if the water has somewhere to go.
          </h2>
          <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground">
            Collingwood sits on clay and runoff off the escarpment. Every patio we build starts with where the water goes, and we fix drainage on properties where someone else built the patio.
          </p>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {fixes.map((f) => (
              <li key={f} className="flex items-start gap-3 border-t pt-3 text-sm">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>

          <div className="relative mt-12 aspect-[16/10] overflow-hidden rounded-sm">
            <Image src="/work/drainage-trench.png" alt="French drain trench with perforated pipe in a fabric sock on clear stone, beside a house" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>

        <div className="lg:pt-24">
          <div className="rounded-sm border bg-background p-6 md:p-8">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-xl font-medium tracking-tight">Inside a French drain</h3>
              <p className="text-xs text-muted-foreground">Select a layer</p>
            </div>

            <div className="mt-6 flex gap-6">
              <div className="flex w-28 shrink-0 flex-col overflow-hidden rounded-sm md:w-36" role="list" aria-label="Drain layers, top to bottom">
                {layers.map((l, i) => (
                  <button
                    key={l.name}
                    type="button"
                    role="listitem"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    aria-label={l.name}
                    aria-current={i === active}
                    className={`${l.h} ${l.tone} relative transition-opacity ${i === active ? 'opacity-100 ring-2 ring-accent ring-inset' : 'opacity-70 hover:opacity-100'}`}
                  />
                ))}
              </div>

              <ol className="flex flex-1 flex-col">
                {layers.map((l, i) => (
                  <li key={l.name}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      onMouseEnter={() => setActive(i)}
                      className={`flex w-full items-baseline justify-between gap-3 border-b py-2.5 text-left text-sm transition-colors ${
                        i === active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <span className={i === active ? 'font-medium' : ''}>{l.name}</span>
                      <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{l.depth}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>

            <p className="mt-6 min-h-20 border-l-2 border-accent pl-4 leading-relaxed text-foreground/85" aria-live="polite">
              {layers[active].note}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
