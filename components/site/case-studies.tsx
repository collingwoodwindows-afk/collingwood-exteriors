import { ProjectPhoto as Image } from '@/components/site/project-photo'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { caseStudies } from '@/lib/projects'

export function CaseStudies() {
  const [lead, ...more] = caseStudies
  const phase = lead.phases[1]

  return (
    <section id="work" aria-labelledby="journal-title" className="portfolio-room">
      <div className="wrap folio">
        <div className="room-head">
          <div><p className="scene-kicker">Built on site, kept for years</p><h2 id="journal-title">Work with a point of view.</h2></div>
          <p>Finished places first. Then the choices, hard work and small details that made them last.</p>
        </div>
        <article className="journal-lead">
          <Link href={`/projects/${lead.slug}/`} className="journal-photo" aria-label={`View the completed ${lead.title} project`}>
            <Image src={lead.cover.src} alt={lead.cover.alt} fill sizes="(min-width: 900px) 58vw, 100vw" className="object-cover" />
            <span className="photo-index">Completed work · {lead.place}</span>
          </Link>
          <div className="journal-copy">
            <p className="byline">{[lead.place, lead.year].filter(Boolean).join(' · ')}</p>
            <h3>{lead.title}</h3>
            <p>{lead.summary}</p>
            <Link className="journal-read" href={`/projects/${lead.slug}/`}>Read the build story <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <Link className="journal-note" href={`/projects/${lead.slug}/#phase-2`}>
              <Image src={phase.photos[0].src} alt="" width={72} height={56} sizes="72px" />
              <span><small>Inside the build · {phase.duration}</small><strong>{phase.name}</strong></span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </article>
        <div className="journal-more-head"><h3 className="journal-more">More from the journal</h3><span>{caseStudies.length} project stories</span></div>
        <div className="project-wall journal-grid">
          {more.map((project) => (
            <Link key={project.slug} className="project-panel" href={`/projects/${project.slug}/`}>
              <Image src={project.cover.src} alt={project.cover.alt} fill sizes="(min-width: 1100px) 25vw, (min-width: 650px) 48vw, 100vw" className="object-cover" />
              <div className="panel-caption"><div><small>{[project.place, project.year].filter(Boolean).join(' / ')}</small><h3>{project.title}</h3></div><ArrowUpRight aria-hidden="true" /></div>
            </Link>
          ))}
        </div>
        <Link href="/projects/" className="journal-read journal-index-link">Browse the complete project journal <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
    </section>
  )
}
