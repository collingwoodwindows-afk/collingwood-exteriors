import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { ProjectPhoto } from '@/components/site/project-photo'
import { caseStudies } from '@/lib/projects'

export const metadata: Metadata = {
  title: 'Project journal',
  description: 'See completed stonework, decks and timber projects from Collingwood Exteriors, with photographs from each stage of the build.',
}

export default function JournalPage() {
  return (
    <main id="main-content" tabIndex={-1} className="journal-directory">
      <header className="directory-header">
        <div className="wrap home-section-head">
          <div><p className="field-label"><span aria-hidden="true" /> Southern Georgian Bay</p><h1 className="font-serif">Project journal</h1></div>
          <p>See what we built, what the site called for, and how the work came together.</p>
        </div>
      </header>
      <div className="wrap directory-body">
        <ul className="directory-grid" aria-label="Completed projects">
          {caseStudies.map((project, index) => (
            <li key={project.slug}>
              <Link className="work-card" href={`/projects/${project.slug}/`}>
                <div className="work-card-image"><ProjectPhoto {...project.cover} alt="" fill priority={index === 0} sizes="(min-width: 1750px) 540px, (min-width: 1101px) 31vw, (min-width: 701px) 46vw, 100vw" className="object-cover" /></div>
                <div className="work-card-copy">
                  <div><p>{[project.trades.join(' / '), project.year].filter(Boolean).join(' · ')}</p><h2 className="font-serif">{project.title}</h2><span>{project.summary}</span></div>
                  <ArrowUpRight size={21} aria-hidden="true" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <div className="directory-contact"><h2 className="font-serif">Planning a similar project?</h2><Link href="/#consult" className="bay-action">Arrange a site visit <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
      </div>
    </main>
  )
}
