import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { ProjectPhoto } from '@/components/site/project-photo'
import { caseStudies, getCaseStudy } from '@/lib/projects'

export function generateStaticParams() {
  return caseStudies.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = getCaseStudy(slug)
  if (!project) return {}
  return {
    title: `${project.title}, ${project.place}`,
    description: project.summary,
    openGraph: { title: `${project.title} | Collingwood Exteriors`, description: project.summary, images: [project.cover.src] },
  }
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getCaseStudy(slug)
  if (!project) notFound()

  const index = caseStudies.findIndex((item) => item.slug === project.slug)
  const next = caseStudies[(index + 1) % caseStudies.length]

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="project-hero" aria-labelledby="project-title">
        <div className="wrap project-hero-copy">
          <Link href="/projects/" className="project-back"><ArrowLeft aria-hidden="true" /> Project journal</Link>
          <div className="project-hero-title">
            <div>
              <p className="project-kicker">{project.trades.join(' · ')}</p>
              <h1 id="project-title">{project.title}</h1>
            </div>
            <p className="project-summary">{project.summary}</p>
          </div>
        </div>
        <figure className={`wrap project-cover-plate project-cover-plate--${project.slug}`}>
          <div className="project-hero-image">
            <ProjectPhoto src={project.cover.src} alt={project.cover.alt} fill priority sizes="(min-width: 1440px) 1330px, 100vw" className="object-cover" />
          </div>
          <figcaption><span>Completed project</span><span>{project.place}{project.year ? ` · ${project.year}` : ''}</span></figcaption>
        </figure>
      </section>

      <nav aria-label="On this project page" className="detail-jumps">
        <div className="wrap">
          <a href="#brief">Project brief</a>
          <a href="#build">Build stages</a>
          <a href="#materials">Materials</a>
          <a href="#result">Finished work</a>
        </div>
      </nav>

      <section className="wrap" aria-label="Project details">
        <dl className="project-facts">
          {[
            { label: 'Location', value: project.place },
            { label: 'Completed', value: project.year },
            { label: 'Duration', value: project.duration },
            { label: 'Build stages', value: `${project.phases.length} phases` },
          ].filter((fact) => fact.value).map((fact) => (
            <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
          ))}
        </dl>
      </section>

      <section id="brief" className="wrap folio project-context">
        <div><p className="byline">The brief</p><h2>{project.brief}</h2></div>
        <div><p className="byline">What made it hard</p><p>{project.challenge}</p></div>
      </section>

      <section id="build" className="project-process" aria-labelledby="process-title">
        <div className="wrap folio project-process-layout">
          <aside className="project-process-nav">
            <p className="byline">The work, in order</p>
            <h2 id="process-title">How it was built.</h2>
            <ol>
              {project.phases.map((phase, index) => (
                <li key={phase.name}>
                  <a href={`#phase-${index + 1}`}><span>{String(index + 1).padStart(2, '0')} · {phase.name}</span>{phase.duration && <span>{phase.duration}</span>}</a>
                </li>
              ))}
              <li><a href="#result"><span>Completed work</span><span>View the finished project</span></a></li>
            </ol>
          </aside>

          <ol className="project-phases">
            {project.phases.map((phase, index) => (
              <li key={phase.name} id={`phase-${index + 1}`} className="project-phase">
                <div className="project-phase-heading"><h3><span>{String(index + 1).padStart(2, '0')} / </span>{phase.name}</h3>{phase.duration && <span>{phase.duration}</span>}</div>
                <div className="project-phase-gallery">
                  {phase.photos.map((photo) => (
                    <figure key={photo.src}>
                      <a href={photo.src} className="project-phase-image" aria-label={`Open full-size photograph: ${photo.alt}`}>
                        <ProjectPhoto src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-contain" />
                      </a>
                      <figcaption>{photo.alt}</figcaption>
                    </figure>
                  ))}
                </div>
                <div className="project-phase-copy">
                  <p>{phase.body}</p>
                  {phase.points.length > 0 && <ul>{phase.points.map((point) => <li key={point}>{point}</li>)}</ul>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="materials" className="wrap folio project-specification" aria-labelledby="specification-title">
        <p className="byline">Specification</p>
        <h2 id="specification-title">Materials and details.</h2>
        <dl className="project-specs">
          {project.specs.map((spec) => <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}
        </dl>
      </section>

      <section id="result" className="project-result">
        <div className="wrap folio project-result-inner">
          <div className="project-result-image"><ProjectPhoto src={project.outcomePhoto.src} alt={project.outcomePhoto.alt} fill sizes="(min-width: 900px) 50vw, 100vw" className="object-cover" /></div>
          <div className="project-result-copy">
            <p className="byline">The finished work</p>
            <p>{project.outcome}</p>
            <Link href="/#consult" className="solid-link">Talk to us about your property <ArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <Link href={`/projects/${next.slug}/`} className="next-project wrap folio group">
        <div><small>Next from the journal</small><span>{next.title}</span></div>
        <ArrowRight aria-hidden="true" />
      </Link>
    </main>
  )
}
