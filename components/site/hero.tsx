import { ArrowDown, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { ProjectPhoto } from './project-photo'
import { caseStudies } from '@/lib/projects'

const materials = [
  { href: '/services/natural-stone/', label: 'Natural stone' },
  { href: '/services/custom-decks/', label: 'Custom decks' },
  { href: '/services/timber-structures/', label: 'Timber structures' },
]

export function Hero() {
  const project = caseStudies.find(({ slug }) => slug === 'granite-entry-court')!
  return (
    <section className="cinema" aria-labelledby="bay-title">
      <div className="cinema-frame" aria-hidden="true">
        <ProjectPhoto src="/work/entry-cover.webp" alt="" fill priority sizes="100vw" className="object-cover" />
      </div>
      <div className="cinema-grade" aria-hidden="true" />

      <div className="cinema-stage">
        <div className="cinema-slate">
          <p className="cinema-reveal" style={{ '--d': '0ms' } as React.CSSProperties}>Southern Georgian Bay, Ontario</p>
          <p className="cinema-reveal cinema-coords" style={{ '--d': '80ms' } as React.CSSProperties} aria-hidden="true">44.50° N / 80.22° W</p>
        </div>

        <div className="cinema-title-block">
          <h1 id="bay-title" className="cinema-title">
            <span className="cinema-line"><span style={{ '--d': '120ms' } as React.CSSProperties}>Hand-cut stone.</span></span>
            <span className="cinema-line"><em style={{ '--d': '260ms' } as React.CSSProperties}>Custom timber.</em></span>
          </h1>

          <div className="cinema-foot cinema-reveal" style={{ '--d': '520ms' } as React.CSSProperties}>
            <p>Stone entries, timber decks and outdoor rooms, built for life on Georgian Bay.</p>
            <div className="cinema-actions">
              <a href="#work" className="cinema-primary">Explore the work <ArrowDown size={16} aria-hidden="true" /></a>
              <a href="#consult" className="cinema-secondary">Discuss a project <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </div>

      <div className="cinema-rail cinema-reveal" style={{ '--d': '700ms' } as React.CSSProperties}>
        <Link href={`/projects/${project.slug}/`} className="cinema-feature">
          <span>On the cover</span>
          <strong>{project.title}</strong>
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
        <nav aria-label="Explore by material" className="cinema-materials">
          {materials.map((item) => (
            <Link key={item.href} href={item.href}>{item.label} <ArrowUpRight size={16} aria-hidden="true" /></Link>
          ))}
        </nav>
      </div>
    </section>
  )
}
