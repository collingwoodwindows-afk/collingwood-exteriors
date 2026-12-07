import { ArrowDown, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { ProjectPhoto } from './project-photo'
import { caseStudies } from '@/lib/projects'

const materials = [
  { href: '/services/natural-stone/', label: 'Natural stone' },
  { href: '/services/custom-decks/', label: 'Custom decks' },
  { href: '/services/timber-structures/', label: 'Timber structures' },
]

export function Hero() {
  const project = caseStudies.find(({ slug }) => slug === 'patio-restoration')!
  const projectHref = `/projects/${project.slug}/`

  return (
    <section className="cinema" aria-labelledby="bay-title">
      <div className="cinema-spread">
        <div className="cinema-stage">
          <p className="field-label"><span aria-hidden="true" /> Southern Georgian Bay, Ontario</p>
          <h1 id="bay-title" className="cinema-title font-sans">
            <span>Hand-cut stone.</span>{' '}<span>Custom timber.</span>
          </h1>
          <p className="cinema-deck">Stone entries, timber decks and outdoor rooms in Collingwood and The Blue Mountains.</p>
          <div className="cinema-actions">
            <a href="#work" className="cinema-primary">Explore the work <ArrowDown size={18} aria-hidden="true" /></a>
            <a href="#consult" className="cinema-secondary">Discuss a project <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>

        <figure className="cinema-frame">
          <div className="cinema-image">
            <ProjectPhoto {...project.outcomePhoto} fill priority sizes="(min-width: 1850px) 980px, (min-width: 901px) 54vw, 100vw" className="object-cover" />
          </div>
          <figcaption>
            <span>{project.place} <span aria-hidden="true">/</span> Completed work</span>
            <Link href={projectHref} className="cinema-feature">
              {project.title} <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </figcaption>
        </figure>
      </div>

      <nav aria-label="Explore exterior services" className="cinema-rail">
        <div className="cinema-rail-inner">
          <a className="cinema-rail-label" href="#services">Exterior services <ArrowDown size={16} aria-hidden="true" /></a>
          {materials.map((item) => (
            <Link key={item.href} href={item.href}>{item.label} <ArrowUpRight size={16} aria-hidden="true" /></Link>
          ))}
        </div>
      </nav>
    </section>
  )
}
