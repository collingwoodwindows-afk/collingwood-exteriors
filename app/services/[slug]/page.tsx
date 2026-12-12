import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { RailingsGallery } from '@/components/site/railings'
import { JsonLd, breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/lib/seo'
import { servicePages } from '@/lib/service-pages'
import { site } from '@/lib/site'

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
    // The brand already says Collingwood, so the title names the other town and stays under ~60 characters.
    title: service.name + ' in The Blue Mountains',
    description: servicePages[service.slug].intro[0].slice(0, 155).replace(/\s+\S*$/, '') + '…',
    alternates: { canonical: path },
    openGraph: { title: service.name + ' | Collingwood Exteriors', description: service.line, url: path, images: [service.img.src] },
  }
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug)
  if (!service) notFound()
  const note = designNotes[service.slug]
  const page = servicePages[service.slug]
  const projects = note.proof.map(getCaseStudy).filter((project): project is (typeof caseStudies)[number] => Boolean(project))
  const related = page.related.map((slug) => getService(slug)).filter((s): s is (typeof services)[number] => Boolean(s))
  const name = service.name.toLowerCase()

  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={serviceJsonLd(service)} />
      <JsonLd data={faqJsonLd(page.faqs)} />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/#services' }, { name: service.name, path: '/services/' + service.slug + '/' }])} />
      <section className="cover detail">
        <div className="cover-copy">
          <Link href="/#services" className="byline">← All services</Link>
          <h1>{service.name}<span className="h1-place">in Collingwood &amp; The Blue Mountains</span></h1>
          <p className="cover-intro">{service.line}</p>
          <Link href="/#consult" className="solid-link">Book a site visit <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <figure className="cover-photo">
          <Image src={service.img.src} alt={service.img.alt} fill priority sizes="(min-width:900px) 54vw,100vw" className="object-cover" />
          {note.concept && <figcaption>Design concept</figcaption>}
        </figure>
      </section>

      <ul className="fact-strip" aria-label={service.name + ' at a glance'}>
        {page.facts.map((fact, i) => <li key={fact}><span aria-hidden="true">0{i + 1}</span>{fact}</li>)}
      </ul>

      <section className="wrap folio service-overview">
        <div>
          <p className="eyebrow">{service.name} in Collingwood</p>
          <h2 className="display display-sm">{page.lead}</h2>
        </div>
        <div className="service-intro">
          {page.intro.map((para) => <p key={para.slice(0, 24)}>{para}</p>)}
          <h3>What we build</h3>
          <ul className="scope-grid">
            {service.scope.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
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
        <p className="eyebrow">Before work begins</p>
        <div className="section-head">
          <h2>{note.heading}</h2>
          <p>{note.body}</p>
        </div>
        <ol className="method">
          {service.method.map((step, index) => (
            <li key={step.title}><small>Step {index + 1}</small><h3>{step.title}</h3><p>{step.body}</p></li>
          ))}
        </ol>
      </section>

      <section className="service-faq" aria-labelledby="faq-title">
        <div className="wrap folio">
          <div>
            <p className="eyebrow">Questions</p>
            <h2 id="faq-title" className="display display-sm">{service.name}: what people ask.</h2>
          </div>
          <div className="faq-list">
            {page.faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap folio service-reach">
        <div>
          <p className="eyebrow">Where we work</p>
          <h2 className="display display-sm">{service.name} across southern Georgian Bay.</h2>
          <p>We build {name} in {site.towns.slice(0, -1).join(', ')} and {site.towns.at(-1)}. Book a site visit and we will walk the property with you.</p>
          <div className="reach-actions">
            <Link href="/#consult" className="solid-link">Book a site visit <ArrowUpRight size={16} aria-hidden="true" /></Link>
            <a href={'tel:' + site.tel} className="plain-link">Call {site.phone}</a>
          </div>
        </div>
        {related.length > 0 && (
          <div>
            <h3>Often built together</h3>
            <ul className="related-services">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={'/services/' + r.slug + '/'}>
                    <Image src={r.img.src} alt="" width={96} height={72} className="trade-thumb" />
                    <span>{r.name}<small>{r.line}</small></span>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </main>
  )
}
