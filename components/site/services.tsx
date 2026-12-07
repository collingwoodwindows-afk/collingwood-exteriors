import { services } from '@/lib/services'
import Link from 'next/link'
import { ProjectPhoto } from './project-photo'
import { ArrowUpRight } from 'lucide-react'

const mainServices = [
  { slug: 'natural-stone', description: 'Flagstone patios, front walks, steps and stone-clad porches.' },
  { slug: 'custom-decks', description: 'Decks and terraces with stairs, privacy screens and built-in seating.' },
  { slug: 'timber-structures', description: 'Pavilions, pergolas and covered outdoor spaces.', concept: true },
]

export function Services() {
  const otherServices = services.filter((service) => !mainServices.some(({ slug }) => slug === service.slug))

  return (
    <section id="services" className="home-services" aria-labelledby="services-title">
      <div className="wrap folio">
        <div className="home-section-head">
          <div><p className="field-label"><span aria-hidden="true" /> Our services</p><h2 className="font-serif" id="services-title">What we build</h2></div>
          <p>Start with the part of your property you want to change. We can plan stone, timber, lighting and railings together.</p>
        </div>
        <ul className="service-tiles">
          {mainServices.map(({ slug, description, concept }) => {
            const service = services.find((item) => item.slug === slug)!
            return (
              <li key={slug}>
                <Link className="service-tile" href={`/services/${slug}/`}>
                  <div className="service-tile-image">
                    <ProjectPhoto {...service.img} fill sizes="(min-width: 1750px) 540px, (min-width: 761px) 31vw, 100vw" className="object-cover" />
                    {concept && <span>Illustrative concept</span>}
                  </div>
                  <div className="service-tile-copy">
                    <div><h3>{service.name}</h3><p>{description}</p></div>
                    <ArrowUpRight size={21} aria-hidden="true" />
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
        <div className="other-services">
          <h3>More for your exterior</h3>
          <ul>
            {otherServices.map(({ slug, name }) => (
              <li key={slug}><Link href={`/services/${slug}/`}>{name}<ArrowUpRight size={16} aria-hidden="true" /></Link></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
