import { ArrowDown, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { ProjectPhoto } from './project-photo'

export function Hero() {
  return (
    <section className="bay-scene" aria-labelledby="bay-title">
      <div className="scene-inner">
        <div className="scene-copy">
          <p className="scene-locator">Collingwood · Southern Georgian Bay</p>
          <p className="scene-kicker">Exterior construction, considered in every detail</p>
          <h1 id="bay-title">Hand-cut stone.<br />Custom timber.</h1>
          <p className="scene-lede">
            Outdoor places built around the way you live here: from the first stone at the door to the last light across the terrace.
          </p>
          <div className="scene-actions">
            <a className="scene-button" href="#work">Explore the work <ArrowDown size={17} aria-hidden="true" /></a>
            <a className="scene-secondary" href="#consult">Discuss a project <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          <Link className="hero-journal" href="/projects/oak-trestle-table/">
            <ProjectPhoto src="/work/harvest-journal-26.webp" alt="Finished whitewashed harvest table with its restored trestle base" width={88} height={80} sizes="88px" />
            <span><small>From the project journal</small><strong>The Blue Mountains Harvest Table</strong></span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <figure className="scene-image-wrap">
          <ProjectPhoto
            src="/work/hero-dusk.png"
            alt="A lit stone terrace beneath tall pines overlooking Georgian Bay at dusk"
            fill
            priority
            sizes="(min-width: 900px) 58vw, 100vw"
            className="scene-photo"
          />
          <figcaption><span>Outdoor living, after the sun goes down</span><span>Southern Georgian Bay</span></figcaption>
        </figure>
      </div>
    </section>
  )
}
