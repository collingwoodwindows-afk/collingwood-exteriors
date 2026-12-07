import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { ProjectPhoto } from '@/components/site/project-photo'

export const metadata = {
  title: 'About the crew',
  description: 'How Collingwood Exteriors approaches site visits, written scopes and construction in southern Georgian Bay.',
}

const steps = [
  { title: 'Walk the property', body: 'We look at access, grade and how you move between the house and the yard. Bring any photos, drawings or details you want to keep.' },
  { title: 'Agree on a written scope', body: 'Review where the work starts and ends, which materials are included and how the site will be used during construction.' },
  { title: 'Walk the finished work', body: 'Look at how the new work meets the house and landscape. We go through the finishes, how to care for them and any follow-up items.' },
]

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="cover detail" aria-labelledby="about-title">
        <div className="cover-copy">
          <p className="field-label"><span aria-hidden="true" /> About the crew</p>
          <h1 id="about-title">Behind <em>the work.</em></h1>
          <p className="cover-intro">We build and restore the parts of a property people use every day: the front walk, the deck steps and the table outside.</p>
          <Link href="/#consult" className="solid-link">Arrange a site walk <ArrowUpRight aria-hidden="true" /></Link>
        </div>
        <figure className="cover-photo">
          <ProjectPhoto src="/work/harvest-journal-9.webp" alt="Checking the fit of an original timber joint with a framing square" fill priority sizes="(min-width: 900px) 54vw, 100vw" className="object-cover" />
          <figcaption><span>In the workshop</span><span>Harvest Table restoration</span></figcaption>
        </figure>
      </section>
      <section className="wrap folio">
        <p className="byline">Working together</p>
        <div className="section-head">
          <h2>From the first walk to the last detail.</h2>
          <p>For properties in Collingwood, The Blue Mountains and the surrounding area, the work starts with the site and the way you use it.</p>
        </div>
        <ol className="method">
          {steps.map((step, index) => <li key={step.title}><small>Step {index + 1}</small><h3>{step.title}</h3><p>{step.body}</p></li>)}
        </ol>
        <Link href="/projects/" className="plain-link">See how the work comes together <ArrowUpRight aria-hidden="true" /></Link>
      </section>
    </main>
  )
}
