import { ProjectPhoto } from './project-photo'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { getCaseStudy } from '@/lib/projects'

const highlights = ['granite-entry-court', 'lakeside-deck', 'oak-trestle-table']

export function CaseStudies() {
  return (
    <section id="work" className="home-work" aria-labelledby="journal-title">
      <div className="wrap folio">
        <div className="home-section-head">
          <div><p className="field-label"><span aria-hidden="true" /> The project journal</p><h2 id="journal-title" className="font-serif">See the finished work</h2></div>
          <Link href="/projects/" className="bay-link">Browse all projects <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <ul className="work-gallery">
          {highlights.map((slug, index) => {
            const project = getCaseStudy(slug)!
            return (
              <li key={slug}>
                <Link className="work-card" href={`/projects/${slug}/`}>
                  <div className="work-card-image">
                    <ProjectPhoto {...(index === 0 ? project.outcomePhoto : project.cover)} fill sizes={index === 0 ? '(min-width: 1750px) 1050px, (min-width: 901px) 60vw, 100vw' : '(min-width: 1750px) 600px, (min-width: 701px) 45vw, 100vw'} className="object-cover" />
                  </div>
                  <div className="work-card-copy">
                    <div><p>{[project.place, project.year].filter(Boolean).join(' · ')}</p><h3 className="font-serif">{project.title}</h3>{index === 0 && <span>{project.summary}</span>}</div>
                    <ArrowUpRight size={21} aria-hidden="true" />
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
