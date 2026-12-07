import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from 'lucide-react'
import { ProjectPhoto } from '@/components/site/project-photo'
import { caseStudies, getCaseStudy } from '@/lib/projects'
import { getService, services } from '@/lib/services'

const designNotes: Record<string, { heading: string; body: string; concept?: boolean; proof: string[] }> = {
  'natural-stone': {
    heading: 'Start with the stone and the thresholds.',
    body: 'Look at the entry from the drive and from inside the house. Those two views help set the line of the walk, where a step should land and which pieces deserve the most visible positions.',
    proof: ['granite-entry-court', 'stone-porch', 'patio-restoration'],
  },
  railings: {
    heading: 'Decide what the railing should frame.',
    body: 'A terrace overlooking a garden and a stair at the front door have different jobs. We discuss sightlines, how the handrail feels, what it mounts to and how the finish will weather.',
    concept: true,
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
  return { title: service.name + ' in Collingwood', description: service.line }
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug)
  if (!service) notFound()
  const note = designNotes[service.slug]
  if (!note) notFound()
  const projects = note.proof.map(getCaseStudy).filter((project): project is (typeof caseStudies)[number] => Boolean(project))

  return (
    <main id="main-content" tabIndex={-1}>
      <section className={`service-hero service-hero--${service.slug} ${note.concept ? 'service-hero--concept' : 'service-hero--built'}`} aria-labelledby="service-title">
        <div className="wrap service-spread">
          <div className="service-copy">
            <Link href="/#services" className="service-back"><ArrowLeft aria-hidden="true" /> All services</Link>
            <p className="field-label"><span aria-hidden="true" /> Southern Georgian Bay</p>
            <h1 id="service-title">{service.name}</h1>
            <p className="service-statement">{service.statement}</p>
            <p className="service-intro">{service.intro}</p>
            <Link href="/#consult" className="solid-link">Discuss your property <ArrowUpRight aria-hidden="true" /></Link>
          </div>
          <figure className="service-plate">
            <div className="service-image">
              <ProjectPhoto src={service.img.src} alt={service.img.alt} fill priority sizes="(min-width: 900px) 55vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="plate-caption"><span>{note.concept ? 'Illustrative concept · not a completed project' : 'Completed project photography'}</span></figcaption>
          </figure>
        </div>
        <ul className="wrap service-points" aria-label="Service details">
          {service.points.map((point) => <li key={point}>{point}</li>)}
        </ul>
      </section>

      <nav aria-label="On this service page" className="detail-jumps">
        <div className="wrap">
          <a href="#scope">What we build</a>
          {projects.length > 0 && <a href="#examples">Completed projects</a>}
          <a href="#method">How we build it</a>
          <a href="#questions">Common questions</a>
        </div>
      </nav>

      <section id="scope" className="wrap folio" aria-labelledby="service-overview-title">
        <p className="byline">Before work begins</p>
        <div className="service-overview">
          <h2 id="service-overview-title">{note.heading}</h2>
          <p>{note.body}</p>
        </div>
        <ul className="scope-grid" aria-label={`${service.name} scope of work`}>
          {service.scope.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      {projects.length > 0 && (
        <section id="examples" className="service-work" aria-labelledby="service-work-title">
          <div className="wrap folio">
            <div className="room-head">
              <div><p className="scene-kicker">Finished work, in context</p><h2 id="service-work-title">From the project journal.</h2></div>
              <p>Completed projects related to {service.name.toLowerCase()}.</p>
            </div>
            <div className="service-projects">
              {projects.map((project) => (
                <Link key={project.slug} href={`/projects/${project.slug}/`} className="project-panel">
                  <ProjectPhoto src={project.cover.src} alt={project.cover.alt} fill sizes="(min-width: 900px) 48vw, 100vw" className="object-cover" />
                  <span className="panel-caption"><span><small>{project.place} · Completed work</small><span className="service-project-title">{project.title}</span></span><ArrowUpRight aria-hidden="true" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="method" className="wrap folio" aria-labelledby="service-method-title">
        <p className="byline">Construction sequence</p>
        <div className="section-head service-section-head"><h2 id="service-method-title">How the work comes together.</h2></div>
        <ol className="service-method">
          {service.method.map((step, index) => (
            <li key={step.title}><span>Step {index + 1}</span><h3>{step.title}</h3><p>{step.body}</p></li>
          ))}
        </ol>
        <dl className="service-specs" aria-label={`${service.name} material details`}>
          {service.specs.map((spec) => (
            <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>
          ))}
        </dl>
      </section>

      <section id="questions" className="wrap folio service-faq" aria-labelledby="service-faq-title">
        <div><p className="byline">Good questions</p><h2 id="service-faq-title">A few things worth knowing.</h2></div>
        <div className="service-faq-list">
          {service.faq.map((item) => (
            <details key={item.q}><summary>{item.q}<Plus size={18} aria-hidden="true" /></summary><p>{item.a}</p></details>
          ))}
        </div>
      </section>

      <section className="wrap service-bottom">
        <h2>Let’s look at the property together.</h2>
        <Link href="/#consult" className="solid-link">Arrange a site visit <ArrowRight aria-hidden="true" /></Link>
      </section>
    </main>
  )
}
