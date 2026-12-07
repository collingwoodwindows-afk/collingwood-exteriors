'use client'

import { useState } from 'react'
import Image from 'next/image'

const specs = [
  { k: 'Fixtures', v: 'Solid cast brass. Ages to a dark patina, never rusts.' },
  { k: 'Colour', v: 'Warm 2700K, dimmable. No blue-white glare across the water.' },
  { k: 'Wiring', v: '12V low-voltage, buried 150 mm and mapped to your plan.' },
  { k: 'Control', v: 'Astronomical timer follows sunset all year. App zones optional.' },
]

const zones = ['Paths and walks', 'Steps and stone walls', 'Trees and water edge', 'Patios and tables']

export function Lighting() {
  const [on, setOn] = useState(true)

  return (
    <section id="lighting" className="bg-foreground text-primary-foreground">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-accent">Landscape lighting</p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl font-medium tracking-[-0.03em] text-balance md:text-6xl">
              Half the year it is dark by five. Use the property anyway.
            </h2>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={on}
            onClick={() => setOn((v) => !v)}
            className="flex shrink-0 items-center gap-4 rounded-full border border-primary-foreground/20 py-2 pr-5 pl-2 text-sm transition-colors hover:border-primary-foreground/50"
          >
            <span className={`flex h-8 w-14 items-center rounded-full p-1 transition-colors ${on ? 'bg-accent' : 'bg-primary-foreground/20'}`}>
              <span className={`size-6 rounded-full bg-primary-foreground transition-transform ${on ? 'translate-x-6' : ''}`} />
            </span>
            {on ? 'Lights on' : 'Lights off'}
          </button>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-12">
          <div className="relative aspect-[16/11] overflow-hidden rounded-sm md:col-span-8">
            <Image
              src="/work/lighting-path.png"
              alt="Flagstone garden path at night lit by brass path lights with uplit tree trunks behind"
              fill
              sizes="(min-width: 768px) 65vw, 100vw"
              className={`object-cover transition-[filter] duration-1000 ${on ? '' : 'brightness-[0.18] saturate-[0.3]'}`}
            />
          </div>
          <div className="flex flex-col gap-4 md:col-span-4">
            <div className="relative aspect-square overflow-hidden rounded-sm md:aspect-auto md:flex-1">
              <Image
                src="/work/lighting-fixture.png"
                alt="Solid brass uplight grazing a natural stone wall at dusk"
                fill
                sizes="(min-width: 768px) 30vw, 100vw"
                className={`object-cover transition-[filter] duration-1000 ${on ? '' : 'brightness-[0.18] saturate-[0.3]'}`}
              />
            </div>
            <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-sm bg-primary-foreground/10">
              {zones.map((z) => (
                <li key={z} className="bg-foreground p-4 text-sm text-primary-foreground/80">
                  {z}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <dl className="mt-16 grid gap-10 border-t border-primary-foreground/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {specs.map((s) => (
            <div key={s.k}>
              <dt className="text-sm uppercase tracking-[0.2em] text-accent">{s.k}</dt>
              <dd className="mt-3 leading-relaxed text-primary-foreground/80">{s.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
