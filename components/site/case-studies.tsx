import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { caseStudies } from '@/lib/projects'

export function CaseStudies() {
  const [lead, ...more] = caseStudies

  return (
    <section id="work" aria-labelledby="journal-title" className="portfolio-room">
      <div className="wrap folio">
        <div className="room-head">
          <div><p className="scene-kicker">Selected work</p><h2 id="journal-title">Project journal.</h2></div>
          <p>A closer look at stone entries, porches and terraces.</p>
        </div>
        <article className="journal-lead">
          <div className="journal-photo">
            <Image src={lead.cover.src} alt={lead.cover.alt} fill sizes="(min-width:850px) 55vw,100vw" className="object-cover" />
          </div>
          <div className="journal-copy">
            <p className="byline">{lead.type}</p>
            <h3>{lead.title}</h3>
            <p>{lead.summary}</p>
            <Link className="journal-read" href={`/projects/${lead.slug}`}>View project <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
        </article>
        <h3 className="journal-more">More from the journal</h3>
        <div className="project-wall journal-grid">
          {more.map((project) => (
            <Link key={project.slug} className="project-panel" href={`/projects/${project.slug}`}>
              <Image src={project.cover.src} alt={project.cover.alt} fill sizes="(min-width:650px) 47vw,100vw" className="object-cover" />
              <div className="panel-caption">
                <div><small>{project.type}</small><h3>{project.title}</h3></div>
                <ArrowUpRight aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
