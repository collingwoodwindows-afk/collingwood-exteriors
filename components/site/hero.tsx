import { ArrowDown, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'

import { ProjectPhoto } from './project-photo'

export function Hero() {
  return (
    <section className="bay-scene" aria-labelledby="bay-title">
      <Image
        src="/work/hero-dusk.webp"
        alt="A lit stone terrace beneath tall pines at dusk"
        fill
        priority
        sizes="100vw"
        className="scene-photo"
      />
      <div className="scene-inner">
        <p className="scene-locator"><span aria-hidden="true">⌖</span> Southern Georgian Bay, Ontario</p>
        <div className="scene-body">
          <div className="scene-copy">
            <p className="scene-kicker">Stone · Railings · Lighting</p>
            <h1 id="bay-title">Hand-cut stone,<br />railings and light.</h1>
            <p className="scene-lede">Stone entries, railings, landscape lighting and decks, built around the way you live in Collingwood and The Blue Mountains.</p>
            <div className="scene-actions">
              <a className="scene-button" href="#work">Explore the work <ArrowDown size={17} aria-hidden="true" /></a>
              <a className="scene-secondary" href="#consult">Discuss a project <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <a className="scene-detail scene-feature" href="#railings">
            <div className="scene-feature-photo">
              <ProjectPhoto src="/work/railings/rail-picket-stone-steps.webp" alt="Black aluminum picket railings up stone-faced front steps" fill sizes="264px" className="object-cover" />
            </div>
            <div className="scene-feature-caption">
              <span><small>Picket and glass</small><strong>See the railing work</strong></span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
