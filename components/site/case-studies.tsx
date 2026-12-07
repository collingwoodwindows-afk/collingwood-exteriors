import { ProjectPhoto as Image } from '@/components/site/project-photo'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { caseStudies } from '@/lib/projects'

export function CaseStudies() {
  const lead = caseStudies.find(({ slug }) => slug === 'lakeside-deck')!
  const more = caseStudies.filter(({ slug }) => slug !== lead.slug)
  const phaseIndex = 1
  const phase = lead.phases[phaseIndex]
  const leadHref = `/projects/${lead.slug}/`

  return (
    <section id="work" aria-labelledby="journal-title" className="portfolio-room">
      <div className="wrap folio">
        <div className="room-head">
          <div><p className="field-label"><span aria-hidden="true" /> The project journal</p><h2 id="journal-title" className="font-sans">Selected work.</h2></div>
          <Link href="/projects/" className="journal-read">View all projects <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <article className="journal-lead">
          <figure className="journal-plate">
            <Link href={leadHref} className="journal-photo" aria-label={`View the ${lead.title} project`}>
              <Image {...lead.cover} fill sizes="(min-width: 1712px) 1040px, (min-width: 801px) 64vw, 100vw" className="object-cover" />
            </Link>
            <figcaption><span>Completed work</span><span>{lead.place}</span></figcaption>
          </figure>
          <div className="journal-copy">
            <p className="field-label"><span aria-hidden="true" /> Featured build</p>
            <h3>{lead.title}</h3>
            <p>{lead.summary}</p>
            <Link className="journal-read" href={leadHref}>Read the build story <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <Link className="journal-note" href={`${leadHref}#phase-${phaseIndex + 1}`}>
              <Image src={phase.photos[0].src} alt="" width={96} height={72} sizes="96px" />
              <span><small>Inside the build</small><strong>{phase.name}</strong></span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </article>
        <div className="journal-more-head"><h3 className="journal-more">More from the journal</h3><span>{caseStudies.length} project stories</span></div>
        <div className="project-wall journal-grid">
          {more.map((project) => (
            <Link key={project.slug} className="project-panel" href={`/projects/${project.slug}/`}>
              <div className="wall-print"><Image src={project.cover.src} alt={project.cover.alt} fill sizes="(min-width: 801px) 24vw, (min-width: 550px) 46vw, 100vw" className="object-cover" /></div>
              <div className="panel-caption"><div><small>{[project.place, project.year].filter(Boolean).join(' / ')}</small><h3>{project.title}</h3></div><ArrowUpRight aria-hidden="true" /></div>
            </Link>
          ))}
        </div>
        <Link href="/projects/" className="journal-read journal-index-link">Browse the complete project journal <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
    </section>
  )
}
