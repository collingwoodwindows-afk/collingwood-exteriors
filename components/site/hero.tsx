import { ArrowDown, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { ProjectPhoto } from './project-photo'
import { caseStudies } from '@/lib/projects'

export function Hero() {
  const project = caseStudies.find(({ slug }) => slug === 'granite-entry-court')!
  return (
    <section className="atelier-cover" aria-labelledby="bay-title">
      <div className="atelier-spread">
        <div className="atelier-intro">
          <p className="field-label"><span aria-hidden="true" /> Southern Georgian Bay, Ontario</p>
          <h1 id="bay-title">Hand-cut stone.<br /><i>Custom timber.</i></h1>
          <p className="atelier-deck">Stone entries, timber decks and outdoor rooms, built for life on Georgian Bay.</p>
          <div className="atelier-actions"><a href="#work">Explore the work <ArrowDown size={16} aria-hidden="true" /></a><a href="#consult">Discuss a project <ArrowUpRight size={16} aria-hidden="true" /></a></div>
        </div>
        <figure className="atelier-plate">
          <div className="atelier-elevation"><ProjectPhoto src="/work/entry-cover.webp" alt={project.cover.alt} fill priority sizes="(min-width: 801px) 56vw, 100vw" className="object-cover" /></div>
          <div className="atelier-sample"><ProjectPhoto src="/work/22.jpg" alt="Close-up of the hand-fitted joints between granite slabs" width={230} height={170} sizes="(min-width: 801px) 190px, 105px" /></div>
          <figcaption><div><span>Featured project</span><strong>{project.title}</strong></div><Link href={`/projects/${project.slug}/`} aria-label={`Read the ${project.title} story`}><ArrowUpRight aria-hidden="true" /></Link></figcaption>
        </figure>
      </div>
      <nav aria-label="Explore by material" className="atelier-band"><div><span className="field-label">Explore by material</span><Link href="/services/natural-stone/">Natural stone <ArrowUpRight /></Link><Link href="/services/custom-decks/">Custom decks <ArrowUpRight /></Link><Link href="/services/timber-structures/">Timber structures <ArrowUpRight /></Link></div></nav>
    </section>
  )
}
