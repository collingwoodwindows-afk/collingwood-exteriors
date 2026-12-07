import { ArrowDown, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { ProjectPhoto } from './project-photo'
import { getCaseStudy } from '@/lib/projects'

export function Hero() {
  const project = getCaseStudy('patio-restoration')!

  return (
    <section className="bay-cover" aria-labelledby="bay-title">
      <div className="bay-cover-photo">
        <ProjectPhoto {...project.outcomePhoto} fill priority sizes="100vw" className="object-cover" />
      </div>
      <div className="wrap bay-cover-inner">
        <div className="bay-cover-copy">
          <p className="field-label"><span aria-hidden="true" /> Southern Georgian Bay, Ontario</p>
          <h1 id="bay-title" className="font-serif">Stonework, decks<br />&amp; timber</h1>
          <p>From hand-cut stone entries to decks and timber structures, built for homes in Collingwood and The Blue Mountains.</p>
          <div className="bay-cover-actions">
            <a className="bay-action" href="#consult">Arrange a site visit <ArrowUpRight size={18} aria-hidden="true" /></a>
            <a className="bay-link" href="#work">See completed projects <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <Link href={`/projects/${project.slug}/`} className="bay-cover-credit">
          <span><small>Featured project</small><strong>{project.title}</strong></span>
          <ArrowUpRight size={19} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
