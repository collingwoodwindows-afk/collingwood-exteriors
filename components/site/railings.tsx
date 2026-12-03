'use client'

import { useState } from 'react'
import Image from 'next/image'

const families = [
  {
    id: 'glass',
    name: 'Frameless glass',
    line: 'For the decks and terraces where the view is the point. Nothing between you and the bay but 12 mm of glass.',
    img: { src: '/work/rail-glass.png', alt: 'Frameless glass railing along a stone terrace overlooking the water' },
    specs: [
      ['Panel', '12 mm tempered, laminated on request'],
      ['Mount', 'Core-drilled into stone, or a recessed shoe channel'],
      ['Height', '1070 mm, to Ontario Building Code'],
      ['Care', 'Low-iron glass on request, no green edge'],
    ],
  },
  {
    id: 'cable',
    name: 'Cable and timber cap',
    line: 'Stainless cable on powder-coated posts, capped with a white oak rail you will want to lean on.',
    img: { src: '/work/rail-cable.png', alt: 'Stainless cable railing with a white oak cap rail above granite steps to a lake' },
    specs: [
      ['Cable', '316 marine-grade stainless, 1/8 in'],
      ['Spacing', 'Under 100 mm, tensioned to stay that way'],
      ['Posts', 'Steel, powder-coated, 1.2 m maximum span'],
      ['Cap', 'White oak, cedar or ipe, oiled by hand'],
    ],
  },
  {
    id: 'forged',
    name: 'Forged and steel',
    line: 'Hand-forged picket and flat-bar rails, fitted to stone steps after the steps are set, never before.',
    img: { src: '/work/rail-steel.png', alt: 'Forged steel picket railings beside granite slab steps at a dark-sided house' },
    specs: [
      ['Metal', 'Mild steel, forged and welded in Ontario'],
      ['Finish', 'Hot-dip galvanized, then powder-coat or natural patina'],
      ['Fixing', 'Cored and epoxy-set into the stone tread'],
      ['Detail', 'Scroll, flat-bar or square picket, drawn to the house'],
    ],
  },
]

const alsoBuilt = ['Cedar and ipe timber rails', 'Aluminum picket', 'Dock and boathouse rails', 'Stair and grab rails', 'Pool fencing to code', 'Gates to match']

export function Railings() {
  const [active, setActive] = useState(0)
  const f = families[active]

  return (
    <section id="railings" className="bg-card">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-sm uppercase tracking-[0.24em] text-primary">Railings</p>
            <h2 className="mt-4 font-display text-4xl font-medium tracking-[-0.03em] text-balance md:text-6xl">
              Any rail, fixed into stone the right way.
            </h2>
          </div>
          <p className="max-w-md leading-relaxed text-muted-foreground lg:col-span-5">
            A rail is the part of the property everyone touches. We draw it, fabricate it and core it into the stone ourselves, so there is no bolted plate on top of a finished step.
          </p>
        </div>

        <div className="mt-14 flex gap-8 overflow-x-auto border-b" role="tablist" aria-label="Railing types">
          {families.map((fam, i) => {
            const on = i === active
            return (
              <button
                key={fam.id}
                type="button"
                role="tab"
                id={`rail-tab-${fam.id}`}
                aria-selected={on}
                aria-controls="rail-panel"
                onClick={() => setActive(i)}
                className={`-mb-px shrink-0 border-b-2 pb-4 text-left font-display text-lg tracking-tight transition-colors md:text-xl ${
                  on ? 'border-primary text-foreground' : 'border-transparent text-foreground/40 hover:text-foreground/70'
                }`}
              >
                {fam.name}
              </button>
            )
          })}
        </div>

        <div id="rail-panel" role="tabpanel" aria-labelledby={`rail-tab-${f.id}`} className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-foreground lg:col-span-8">
            <Image key={f.img.src} src={f.img.src} alt={f.img.alt} fill sizes="(min-width: 1024px) 60vw, 100vw" className="photo-in object-cover" />
          </div>
          <div className="flex flex-col lg:col-span-4">
            <p className="leading-relaxed text-foreground/80 text-pretty">{f.line}</p>
            <dl className="mt-8 flex flex-col">
              {f.specs.map(([k, v]) => (
                <div key={k} className="flex flex-col gap-1 border-t py-4">
                  <dt className="text-sm uppercase tracking-[0.18em] text-muted-foreground">{k}</dt>
                  <dd className="text-sm leading-relaxed">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t pt-8 md:flex-row md:items-baseline md:gap-10">
          <p className="shrink-0 text-sm uppercase tracking-[0.24em] text-muted-foreground">We also build</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {alsoBuilt.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
