import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import { ProjectPhoto as Image } from '@/components/site/project-photo'
import { caseStudies } from '@/lib/projects'

export const metadata = {
  title: 'About the crew',
  description: 'How Collingwood Exteriors approaches site visits, written scopes and construction in southern Georgian Bay.',
}

const steps = [
  { title: 'Walk the property', body: 'We look at access, grade and how you move between the house and the yard. Bring any photos, drawings or details you want to keep.' },
  { title: 'Agree on a written scope', body: 'Review where the work starts and ends, which materials are included and how the site will be used during construction.' },
  { title: 'Walk the finished work', body: 'Look at how the new work meets the house and landscape. We go through the finishes, how to care for them and any follow-up items.' },
]

const standards = [
  { title: 'One crew, start to finish', body: 'The people who walk the site with you are the people who build it. Stone, rails, light and timber are planned together, not handed between trades.' },
  { title: 'Measured on site', body: 'Every run, step and post is measured where it will stand and fitted to what it stands on: concrete, stone or deck framing.' },
  { title: 'Built for the freeze', body: 'Drained bases and set posts, so the work stays flat and true through a Georgian Bay winter, not just through July.' },
  { title: 'Care after the build', body: 'We walk the finished work with you, go through how to look after each material and come back for any follow-up items.' },
]

const towns = ['Collingwood', 'The Blue Mountains', 'Thornbury', 'Meaford', 'Wasaga Beach', 'Creemore', 'Clarksburg', 'Barrie']

export default function AboutPage() {
  const strip = caseStudies.slice(0, 4)
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="cover detail">
        <div className="cover-copy">
          <p className="byline">About the crew</p>
          <h1>Behind<br />the work.</h1>
          <p className="cover-intro">We build and restore the parts of a property people use every day: the front walk, the deck steps and the table outside.</p>
          <Link href="/#consult" className="solid-link">Arrange a site walk <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <figure className="cover-photo">
          <Image src="/work/entry-outcome.webp" alt="Finished granite entry court beneath a timber canopy" fill priority sizes="(min-width:900px) 54vw,100vw" className="object-cover" />
          <figcaption>Granite entry court <span>Collingwood</span></figcaption>
        </figure>
      </section>

      <section className="wrap folio">
        <p className="eyebrow">Working together</p>
        <div className="section-head">
          <h2>From the first walk to the last detail.</h2>
          <p>For properties in Collingwood, The Blue Mountains and the surrounding area, the work starts with the site and the way you use it.</p>
        </div>
        <ol className="method">
          {steps.map((step, index) => <li key={step.title}><small>Step {index + 1}</small><h3>{step.title}</h3><p>{step.body}</p></li>)}
        </ol>
      </section>

      <section className="about-standards">
        <div className="wrap folio">
          <p className="scene-kicker">What we stand behind</p>
          <div className="room-head"><h2>Four things on every job.</h2></div>
          <ol className="standards-list">
            {standards.map((s, i) => (
              <li key={s.title}>
                <span className="standards-num">{String(i + 1).padStart(2, '0')}</span>
                <div><h3>{s.title}</h3><p>{s.body}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap folio">
        <div className="section-head">
          <h2>Recent work.</h2>
          <Link href="/projects/" className="plain-link">Open the project journal <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="about-strip">
          {strip.map((p) => (
            <Link key={p.slug} href={'/projects/' + p.slug + '/'} className="about-strip-item">
              <span className="about-strip-photo"><Image src={p.cover.src} alt={p.cover.alt} fill sizes="(min-width:800px) 25vw,50vw" className="object-cover" /></span>
              <small>{p.trades.join(' · ')}</small>
              <strong>{p.title}</strong>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap folio about-area">
        <div>
          <p className="eyebrow">Where we work</p>
          <h2>Southern Georgian Bay, and a little beyond.</h2>
        </div>
        <ul>{towns.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>
    </main>
  )
}
