import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { ProjectPhoto } from '@/components/site/project-photo'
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
            <p>See the finished spaces and how we built them, from site preparation to the final details.</p>
          </div>
          <p className="journal-count">{caseStudies.length} projects · Southern Georgian Bay</p>
        </div>
      </header>
      <div className="wrap folio journal-index">
        {caseStudies.map((project, index) => (
          <article key={project.slug} className="journal-index-entry">
            <figure className="journal-index-plate">
              <Link href={`/projects/${project.slug}/`} className="journal-index-image" aria-label={`Read ${project.title}`}>
                <ProjectPhoto src={project.cover.src} alt={project.cover.alt} fill priority={index === 0} sizes={index === 0 ? '(min-width: 1440px) 1330px, 100vw' : '(min-width: 800px) 58vw, 100vw'} className="object-cover" />
              </Link>
              <figcaption className="plate-caption"><span>Completed work</span><span>{project.place}</span></figcaption>
            </figure>
            <div className="journal-index-copy">
              <p className="byline">{[project.trades.join(' · '), project.year].filter(Boolean).join(' · ')}</p>
              <h2>{project.title}</h2>
              <p>{project.summary}</p>
              <Link href={`/projects/${project.slug}/`} className="journal-read">Read the build story <ArrowUpRight size={18} aria-hidden="true" /></Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}
