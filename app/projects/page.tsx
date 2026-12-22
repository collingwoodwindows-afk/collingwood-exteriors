import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import { ProjectPhoto as Image } from '@/components/site/project-photo'
import { caseStudies } from '@/lib/projects'

export const metadata: Metadata = {
  title: 'Project journal',
  description: 'Construction journals from Collingwood Exteriors, with workshop and site photographs from each build.',
}

export default function JournalPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <header className="portfolio-room">
        <div className="wrap folio journal-index-heading">
          <p className="scene-kicker">Southern Georgian Bay</p>
          <div className="room-head">
            <h1>Project journal.</h1>
            <p>Follow the work from the first layout through the cuts, repairs and finishing details.</p>
          </div>
        </div>
      </header>
      <div className="wrap folio journal-index">
        {caseStudies.map((project, i) => (
          <article key={project.slug} className={'journal-index-entry' + (i === 0 ? ' is-feature' : '')}>
            <Link href={'/projects/' + project.slug + '/'} className="journal-index-image" aria-label={'Read ' + project.title}>
              <Image src={project.cover.src} alt={project.cover.alt} fill sizes="(min-width:800px) 55vw,100vw" className="object-cover" />
            </Link>
            <div className="journal-index-copy">
              <p className="byline"><span className="journal-num">{String(i + 1).padStart(2, '0')} / {String(caseStudies.length).padStart(2, '0')}</span>{project.trades.join(' · ')}</p>
              <h2>{project.title}</h2>
              <p>{project.summary}</p>
              <Link href={'/projects/' + project.slug + '/'} className="journal-read">Read the build story <ArrowUpRight size={18} aria-hidden="true" /></Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}
