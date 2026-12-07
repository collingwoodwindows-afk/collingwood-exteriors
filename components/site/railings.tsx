import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import { ProjectPhoto as Image } from '@/components/site/project-photo'
import { services } from '@/lib/services'

const railings = services.find((s) => s.slug === 'railings')!

/** Captions for the mosaic, keyed by photo. Only what the photo itself shows. */
const captions: Record<string, [string, string]> = {
  '/work/railings/rail-picket-stone-steps.webp': ['Aluminum picket', 'Stone-faced front steps'],
  '/work/railings/rail-glass-terrace-view.webp': ['Glass panel', 'Terrace above the water'],
  '/work/railings/rail-deck-stair.webp': ['Glass and picket', 'New deck and stair'],
  '/work/railings/rail-picket-front-steps.webp': ['Aluminum picket', 'Front steps and landing'],
  '/work/railings/rail-glass-veranda.webp': ['Glass panel', 'Covered veranda'],
  '/work/railings/rail-glass-deck-dusk.webp': ['Glass panel', 'Raised rear deck'],
  '/work/railings/rail-picket-porch.webp': ['Aluminum picket', 'Porch and steps'],
  '/work/railings/rail-glass-porch.webp': ['Glass and picket', 'Front porch'],
}

const styles = [
  {
    name: 'Aluminum picket',
    body: 'Black powder-coated posts, rails and pickets. Clean, upright lines that suit brick, stucco and stone, with stair sections that follow the rise of the steps.',
    suits: 'Front steps, porches, stairs',
  },
  {
    name: 'Glass panel',
    body: 'Glass panels held in black aluminum posts and top rail. The guard is there; the view stays open from the deck, porch or terrace.',
    suits: 'Decks, verandas, terraces',
  },
]

/** The railing photographs as an editorial mosaic. `count` trims the set for tighter spaces. */
export function RailingsGallery({ count = 6, className = '' }: { count?: number; className?: string }) {
  return (
    <ul className={['rail-mosaic', className].join(' ')}>
      {railings.gallery.slice(0, count).map((photo, i) => {
        const [kind, place] = captions[photo.src] ?? ['Railings', '']
        return (
          <li key={photo.src} className="rail-tile">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes={i === 0 ? '(min-width:900px) 62vw, 100vw' : '(min-width:900px) 31vw, 50vw'}
              className="object-cover"
            />
            <span className="rail-caption">
              <small>{kind}</small>
              {place}
            </span>
          </li>
        )
      })}
    </ul>
  )
}

export function Railings() {
  return (
    <section id="railings" aria-labelledby="railings-title" className="portfolio-room">
      <div className="wrap folio">
        <div className="room-head">
          <div>
            <p className="scene-kicker">Railings</p>
            <h2 id="railings-title">The line that finishes the house.</h2>
          </div>
          <p>{railings.line}</p>
        </div>

        <RailingsGallery />

        <div className="rail-styles">
          {styles.map((s) => (
            <article key={s.name}>
              <h3>{s.name}</h3>
              <p>{s.body}</p>
              <p className="rail-suits">
                <small>Suits</small> {s.suits}
              </p>
            </article>
          ))}
          <div className="rail-actions">
            <a className="scene-button" href="#consult">
              Get a railing quote <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <Link className="scene-secondary" href="/services/railings/">
              How we build them <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
