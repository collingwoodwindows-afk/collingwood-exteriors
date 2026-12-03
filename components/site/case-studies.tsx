import { ProjectPhoto as Image } from '@/components/site/project-photo'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { caseStudies } from '@/lib/projects'

export function CaseStudies() {
  const [lead, ...more] = caseStudies
  const phase = lead.phases[1]
  return <section id="work" aria-labelledby="journal-title" className="portfolio-room"><div className="wrap folio">
    <div className="room-head"><div><p className="scene-kicker">From the jobsite</p><h2 id="journal-title">Project journal.</h2></div><p>The job, the decisions and the details that disappear under the finished work.</p></div>
    <article className="journal-lead">
      <div className="journal-photo"><Image src={lead.cover.src} alt={lead.cover.alt} fill sizes="(min-width:850px) 55vw,100vw" className="object-cover"/></div>
      <div className="journal-copy"><p className="byline">{lead.place} · {lead.year}</p><h3>{lead.title}</h3><p>Follow the granite entry from site preparation through the cuts and fitted joints that give the walk its character.</p><Link className="journal-read" href={`/projects/${lead.slug}`}>Read the build story <ArrowUpRight size={18} aria-hidden="true"/></Link>
      <Link className="journal-note" href={`/projects/${lead.slug}#phase-2`}><Image src={phase.photos[0].src} alt="" width={88} height={66}/><span><small>Under the stone · {phase.duration}</small><strong>{phase.name}</strong></span><ArrowUpRight size={17} aria-hidden="true"/></Link></div>
    </article>
    <h3 className="journal-more">More from the journal</h3><div className="project-wall journal-grid">{more.map(p => <Link key={p.slug} className="project-panel" href={`/projects/${p.slug}`}>
      <Image src={p.cover.src} alt={p.cover.alt} fill sizes="(min-width:1100px) 24vw,(min-width:650px) 47vw,100vw" className="object-cover"/>
      <div className="panel-caption"><div><small>{[p.place, p.year].filter(Boolean).join(' / ')}</small><h3>{p.title}</h3></div><ArrowUpRight aria-hidden="true"/></div>
    </Link>)}</div>
    <Link href="/projects/" className="journal-read mt-3">Browse the full project journal <ArrowUpRight size={18} aria-hidden="true" /></Link>
  </div></section>
}
