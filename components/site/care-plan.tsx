import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { ProjectPhoto } from './project-photo'

const seasons = [
  { name: 'Natural stone', work: ['Check joints and step edges after winter', 'Clear leaf buildup and rinse gently'] },
  { name: 'Lighting', work: ['Keep lenses clear of soil and leaves', 'Review timer settings when daylight hours change'] },
  { name: 'Railings', work: ['Check fasteners and handrails seasonally', 'Use cleaners suited to the finish'] },
  { name: 'Outdoor timber', work: ['Follow the finish manufacturer’s care instructions', 'Allow air to circulate under covers'] },
]

export function CarePlan() {
  return (
    <section id="care" className="bg-background">
      <div className="care-spread">
        <figure className="care-plate">
          <div className="care-photograph"><ProjectPhoto src="/work/deck-seating.webp" alt="Timber bench integrated with the privacy screen of a completed deck" fill sizes="(min-width: 960px) 39vw, 100vw" className="object-cover" /></div>
          <figcaption><Link href="/projects/lakeside-deck/">Built-in timber seating <ArrowUpRight size={17} aria-hidden="true" /></Link></figcaption>
        </figure>
        <div className="care-guide">
        <div>
          <div className="lg:col-span-7">
            <p className="field-label"><span aria-hidden="true" /> Property care</p>
            <h2 className="mt-4 font-display text-4xl font-medium tracking-[-0.03em] text-balance md:text-6xl">
              Care for the materials.
            </h2>
          </div>
          <p className="max-w-md leading-relaxed text-muted-foreground lg:col-span-5">
            Seasonal care depends on the material, finish and how exposed your property is. These are good places to start.
          </p>
        </div>

        <ol className="care-topics">
          {seasons.map((s) => (
            <li key={s.name} className="flex flex-col gap-3 border-t py-5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl font-medium tracking-tight">{s.name}</h3>
              </div>
              <ul className="flex flex-col gap-3 text-sm leading-relaxed text-foreground/80">
                {s.work.map((w) => (
                  <li key={w} className="flex gap-3">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    {w}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
            Ask us about the upkeep for the materials you are considering.
          </p>
          <a href="#consult" className="inline-flex items-center rounded-sm border border-foreground px-5 py-3 text-sm font-medium transition-colors hover:bg-foreground hover:text-primary-foreground">
            Discuss your project
          </a>
        </div>
        </div>
      </div>
    </section>
  )
}
