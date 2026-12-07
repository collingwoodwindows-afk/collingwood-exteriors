'use client'

import { ProjectPhoto as Image } from '@/components/site/project-photo'
import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { process } from '@/lib/content'

type Track = keyof typeof process

const tracks: { id: Track; label: string }[] = [
  { id: 'flagstone', label: 'Hand-cut flagstone' },
  { id: 'tables', label: 'Custom outdoor tables' },
]

export function ProcessShowcase() {
  const [track, setTrack] = useState<Track>('flagstone')
  const [index, setIndex] = useState(0)
  const steps = process[track]
  const step = steps[index]

  const choose = (t: Track) => {
    setTrack(t)
    setIndex(0)
  }

  return (
    <section id="craft" aria-labelledby="craft-title">
      <div className="wrap folio">
        <div className="section-head craft-heading">
          <div>
            <p className="field-label"><span aria-hidden="true" /> Process &amp; craft</p>
            <h2 id="craft-title">How we build</h2>
            <p className="craft-intro">Follow a flagstone install or see how we restore an outdoor table, step by step.</p>
          </div>
          <div role="group" aria-label="Craft" className="craft-materials">
            {tracks.map((t) => (
              <button key={t.id} type="button" aria-pressed={track === t.id} onClick={() => choose(t.id)}>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <ol className="craft-steps" aria-label="Steps">
          {steps.map((s, i) => (
            <li key={s.title}>
              <button type="button" onClick={() => setIndex(i)} aria-current={i === index ? 'step' : undefined}>
                <small>Step {i + 1}</small><span>{s.title}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="craft-spread">
          <figure className="craft-plate">
            <div className="craft-photo">
              <Image src={step.photo.src} alt={step.photo.alt} fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="plate-caption"><span>{tracks.find((t) => t.id === track)?.label}</span><span>Step {index + 1} of {steps.length}</span></figcaption>
          </figure>
          <div className="craft-notes">
            <div className="craft-step-copy" aria-live="polite" aria-atomic="true">
              <p className="field-label"><span aria-hidden="true" /> Step {index + 1}</p>
              <h3 className="font-serif">{step.title}</h3>
              <p>{step.note}</p>
              <p>{step.detail}</p>
            </div>
            <div className="craft-controls flex items-center gap-3">
              <button
                onClick={() => setIndex((i) => Math.max(0, i - 1))}
                disabled={index === 0}
                aria-label="Previous step"
                className="flex size-11 items-center justify-center rounded-md border transition-colors hover:bg-background disabled:opacity-40"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
              </button>
              <button
                onClick={() => setIndex((i) => Math.min(steps.length - 1, i + 1))}
                disabled={index === steps.length - 1}
                aria-label="Next step"
                className="flex size-11 items-center justify-center rounded-md border transition-colors hover:bg-background disabled:opacity-40"
              >
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
              <span className="text-sm text-muted-foreground">
                {index + 1} of {steps.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
