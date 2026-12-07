import { services } from '@/lib/services'
import Link from 'next/link'
import { ProjectPhoto as Image } from '@/components/site/project-photo'
import { ArrowUpRight } from 'lucide-react'

export function Services() {
  return (
    <section id="services" className="trade-index" aria-labelledby="services-title">
      <div className="wrap folio">
        <div className="trade-intro"><p className="field-label"><span aria-hidden="true" /> Our services</p>
        <div className="section-head">
          <h2 id="services-title">Stone, timber<br />&amp; beyond.</h2>
          <p>Stone, timber, light and metal planned together, so the finished property feels like one place—not a list of separate trades.</p>
        </div>
        </div><div className="trade-list">
          {services.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}/`} className="trade-link">
              <span className="trade-sample"><Image width={116} height={80} src={service.img.src} alt="" className="trade-thumb" sizes="116px" />{service.img.src.endsWith('.png') && <small>Concept</small>}</span>
              <span className="trade-title"><strong>{service.name}</strong><small>{service.line}</small></span>
              <ArrowUpRight aria-hidden="true" size={20} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
