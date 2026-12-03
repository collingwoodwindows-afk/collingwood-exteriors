import { ArrowDown, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

import { ProjectPhoto } from './project-photo'

export function Hero() {
  return (
    <section className="bay-scene" aria-labelledby="bay-title">
      <Image
        src="/work/hero-dusk.png"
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
            <p className="scene-kicker">Exterior construction</p>
            <h1 id="bay-title">Hand-cut stone.<br />Custom timber.</h1>
            <p className="scene-lede">Stone entries, timber decks and outdoor rooms, built around the way you live in Collingwood and The Blue Mountains.</p>
            <div className="scene-actions">
              <a className="scene-button" href="#work">Explore the work <ArrowDown size={17} aria-hidden="true" /></a>
              <a className="scene-secondary" href="#consult">Discuss a project <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <Link className="scene-detail scene-feature" href="/projects/oak-trestle-table/">
            <div className="scene-feature-photo">
              <ProjectPhoto src="/work/harvest-journal-26.webp" alt="Finished whitewashed Harvest Table in the workshop" fill sizes="264px" className="object-cover" />
            </div>
            <div className="scene-feature-caption">
              <span><small>From the project journal</small><strong>The Harvest Table</strong></span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
