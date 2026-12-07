import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { RailingsGallery } from '@/components/site/railings'
import { JsonLd, breadcrumbJsonLd, serviceJsonLd } from '@/lib/seo'

import { ProjectPhoto as Image } from '@/components/site/project-photo'
import { caseStudies, getCaseStudy } from '@/lib/projects'
import { getService, services } from '@/lib/services'

const designNotes: Record<string, { heading: string; body: string; concept?: boolean; gallery?: boolean; proof: string[] }> = {
  'natural-stone': {
    heading: 'Start with the stone and the thresholds.',
    body: 'Look at the entry from the drive and from inside the house. Those two views help set the line of the walk, where a step should land and which pieces deserve the most visible positions.',
    proof: ['granite-entry-court', 'stone-porch', 'patio-restoration'],
  },
  railings: {
    heading: 'Decide what the railing should frame.',
    body: 'A terrace overlooking a garden and a stair at the front door have different jobs. We discuss sightlines, how the handrail feels, what it mounts to and where picket gives way to glass.',
    gallery: true,
    proof: [],
  },
  'landscape-lighting': {
    heading: 'Walk the route after dark.',
    body: 'The first decisions are where people enter, which steps need to be visible and which surfaces should catch the light. We select fixtures with our specialist supplier around those decisions.',
    concept: true,
    proof: [],
  },
  'outdoor-tables': {
    heading: 'Fit the table to the people around it.',
    body: 'Seating clearance, shade and exposure matter as much as the shape of the top. On a restoration, we look at which marks belong to the piece and which joints or surfaces need work.',
    proof: ['oak-trestle-table'],
  },
  'timber-structures': {
    heading: 'Set the frame against the house and the view.',
    body: 'Post locations shape the way the space is used. We consider how the frame meets the house, how people move through it and what you see from the rooms beside it.',
    concept: true,
    proof: [],
  },
  'fire-features': {
    heading: 'Lay out the seats before placing the fire.',
    body: 'The approach, shelter and room to move around the seating are part of the layout. The site and fuel choice guide clearances, materials and the work needed before installation.',
    concept: true,
    proof: [],
  },
  'custom-decks': {
    heading: 'Draw the deck from the door outward.',
    body: 'The first steps from the house set the circulation. From there we work through stair widths, transitions to the garden, privacy and the details you see from below.',
    proof: ['lakeside-deck'],
  },
}

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug)
  if (!service) return {}
  const path = '/services/' + service.slug + '/'
  return {
    title: service.name + ' in Collingwood & The Blue Mountains',
    description: service.line,
    alternates: { canonical: path },
    openGraph: { title: service.name + ' | Collingwood Exteriors', description: service.line, url: path, images: [service.img.src] },
  }
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug)
  if (!service) notFound()
  const note = designNotes[service.slug]
  const projects = note.proof.map(getCaseStudy).filter((project): project is (typeof caseStudies)[number] => Boolean(project))

  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={serviceJsonLd(service)} />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/#services' }, { name: service.name, path: '/services/' + service.slug + '/' }])} />
      <section className="cover detail">
        <div className="cover-copy">
          <Link href="/#services" className="byline">← All disciplines</Link>
          <h1>{service.name}</h1>
          <p className="cover-intro">{service.line}</p>
          <Link href="/#consult" className="solid-link">Discuss your property <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <figure className="cover-photo">
          <Image src={service.img.src} alt={service.img.alt} fill priority sizes="(min-width:900px) 54vw,100vw" className="object-cover" />
          {note.concept && <figcaption>Design concept</figcaption>}
        </figure>
      </section>

      <section className="wrap folio">
        <p className="eyebrow">Before work begins</p>
        <div className="section-head">
          <h2>{note.heading}</h2>
          <p>{note.body}</p>
        </div>
        <ul className="scope-grid">
          {service.scope.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      {note.gallery && (
        <section className="portfolio-room">
          <div className="wrap folio">
            <div className="room-head">
              <div><p className="scene-kicker">From the job site</p><h2>Finished railings.</h2></div>
              <p>Picket on the steps, glass where the view matters, and both where they meet.</p>
            </div>
            <RailingsGallery count={8} className="rail-mosaic-full" />
          </div>
        </section>
      )}

      {projects.length > 0 && (
        <section className="portfolio-room">
          <div className="wrap folio">
            <div className="room-head">
              <div><p className="scene-kicker">From the project journal</p><h2>See it on site.</h2></div>
            </div>
            <div className="service-projects">
              {projects.map((project) => (
                <Link key={project.slug} href={'/projects/' + project.slug + '/'} className="project-panel">
                  <Image src={project.cover.src} alt={project.cover.alt} fill sizes="(min-width:900px) 44vw,100vw" className="object-cover" />
                  <span className="panel-caption"><span><small>{project.place}</small><span className="service-project-title">{project.title}</span></span><ArrowUpRight aria-hidden="true" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="wrap folio">
        <p className="eyebrow">Construction sequence</p>
        <div className="section-head"><h2>How the work comes together.</h2></div>
        <ol className="method">
          {service.method.map((step, index) => (
            <li key={step.title}><small>Step {index + 1}</small><h3>{step.title}</h3><p>{step.body}</p></li>
          ))}
        </ol>
        <Link href="/#consult" className="plain-link">Ask about your project <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </section>
    </main>
  )
}
