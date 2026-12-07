'use client'

import { ProjectPhoto as Image } from '@/components/site/project-photo'
import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { process } from '@/lib/content'
import { cn } from '@/lib/utils'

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
    <section id="craft" className="border-y bg-card">
      <div
        className="wrap flex flex-col gap-10 section-y"
        onKeyDown={(e) => {
          if (!(e.target instanceof HTMLButtonElement)) return
          if (e.key === 'ArrowRight') setIndex((i) => Math.min(steps.length - 1, i + 1))
          else if (e.key === 'ArrowLeft') setIndex((i) => Math.max(0, i - 1))
        }}
      >
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="eyebrow">Process &amp; craft</p>
            <h2 className="display">
              From rough stock to final fit.
            </h2>
          </div>
          <div role="group" aria-label="Craft" className="flex rounded-md border p-1">
            {tracks.map((t) => (
              <button
                key={t.id}
                aria-pressed={track === t.id}
                onClick={() => choose(t.id)}
                className={cn(
                  'whitespace-nowrap rounded-sm px-4 py-2 text-sm transition-colors',
                  track === t.id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <ol className="grid grid-cols-4 border-t" aria-label="Steps">
          {steps.map((s, i) => (
            <li key={s.title}>
              <button
                onClick={() => setIndex(i)}
                aria-current={i === index ? 'step' : undefined}
                className={cn(
                  '-mt-px flex w-full flex-col items-start gap-1 border-t-2 pt-4 pr-3 text-left transition-colors duration-300',
                  i === index ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground',
                )}
              >
                <span className="font-serif text-sm">Step {i + 1}</span>
                <span className="hidden text-sm font-medium md:block">{s.title}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="grid gap-8 md:grid-cols-12 md:gap-12" aria-live="polite">
          <div className="relative aspect-[4/3] overflow-hidden bg-background md:col-span-7">
            {steps.map((s, i) => (
              <Image
                key={track + s.photo.src}
                src={s.photo.src}
                alt={i === index ? s.photo.alt : ''}
                aria-hidden={i !== index}
                fill
                sizes="(min-width: 768px) 55vw, 100vw"
                className={cn(
                  'object-cover transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none',
                  i === index ? 'scale-100 opacity-100' : 'scale-[1.015] opacity-0',
                )}
              />
            ))}
          </div>
          <div className="flex flex-col justify-between gap-8 md:col-span-5">
            <div key={step.title + track} className="reveal flex flex-col gap-4">
              <p className="font-serif text-7xl leading-none text-primary md:text-8xl">0{index + 1}</p>
              <h3 className="font-serif text-3xl tracking-tight">{step.title}</h3>
              <p className="text-lg leading-relaxed">{step.note}</p>
              <p className="border-l-2 border-primary pl-4 text-sm leading-relaxed text-muted-foreground">{step.detail}</p>
            </div>
            <div className="flex items-center gap-3">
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
