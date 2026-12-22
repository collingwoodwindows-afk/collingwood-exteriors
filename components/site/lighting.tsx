'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { ProjectPhoto } from './project-photo'

/**
 * After dark: one property, three groups of lights. The scene arrives unlit and
 * each group comes on in turn as it scrolls into view; after that the visitor
 * works the switches. The photograph is a design concept and is labelled as one.
 */
const groups = [
  { id: 'path', name: 'Path', note: 'Where people walk' },
  { id: 'trees', name: 'Trees', note: 'What the eye goes to' },
  { id: 'house', name: 'House', note: 'Where they arrive' },
] as const
type Id = (typeof groups)[number]['id']

const src = '/work/lighting-path.webp'
const alt = 'A flagstone path at night, with brass path lights, lit birch trunks and a cabin at the end'

export function Lighting() {
  const [on, setOn] = useState<Record<Id, boolean>>({ path: false, trees: false, house: false })
  const scene = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = scene.current
    if (!el) return
    const timers: number[] = []
    const all = { path: true, trees: true, house: true }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setOn(all)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        ;(['path', 'trees', 'house'] as Id[]).forEach((id, i) =>
          timers.push(window.setTimeout(() => setOn((s) => ({ ...s, [id]: true })), 500 + i * 850)),
        )
      },
      { threshold: 0.45 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      timers.forEach(clearTimeout)
    }
  }, [])

  return (
    <section id="lighting" aria-labelledby="lighting-title" className="night">
      <div className="night-scene" ref={scene}>
        <ProjectPhoto src={src} alt={alt} fill sizes="100vw" className="night-base" />
        {groups.map((g) => (
          <div key={g.id} className={`night-lit night-${g.id}`} data-on={on[g.id]} aria-hidden="true">
            <ProjectPhoto src={src} alt="" fill sizes="100vw" />
          </div>
        ))}
        <div className="night-inner">
          <div className="night-copy">
            <p className="scene-kicker">Landscape lighting</p>
            <h2 id="lighting-title" className="display">
              Dark by five.
              <br />
              Use the property anyway.
            </h2>
            <p>Path, steps, trees and stonework, planned together and aimed after dark with you there.</p>
            <Link className="scene-secondary" href="/services/landscape-lighting/">
              How we light a property <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="night-panel" role="group" aria-label="Switch the lights">
            {groups.map((g) => (
              <button
                key={g.id}
                type="button"
                role="switch"
                aria-checked={on[g.id]}
                onClick={() => setOn((s) => ({ ...s, [g.id]: !s[g.id] }))}
              >
                <span>
                  {g.name}
                  <small>{g.note}</small>
                </span>
                <i aria-hidden="true" />
              </button>
            ))}
            <p>Design concept</p>
          </div>
        </div>
      </div>
    </section>
  )
}
