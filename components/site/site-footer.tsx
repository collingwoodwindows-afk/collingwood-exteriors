import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { site } from '@/lib/site'
import { services } from '@/lib/services'
import { Wordmark } from './wordmark'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-callout">
          <div>
            <p className="field-label"><span aria-hidden="true" /> Start here</p>
            <h2>Good work starts <em>with a walk.</em></h2>
          </div>
          <Link href="/#consult" className="scene-button">Arrange a site visit <ArrowRight aria-hidden="true" /></Link>
        </div>
        <div className="footer-main">
          <div className="footer-brand">
            <Wordmark />
            <p>Stonework, timber and outdoor living for properties across southern Georgian Bay.</p>
            <div className="footer-contact">
              <a href={`tel:${site.tel}`}>{site.phone}</a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
          </div>
          <nav aria-label="Services">
            <p className="footer-nav-title">The work</p>
            <ul className="footer-list">
              {services.map((service) => <li key={service.slug}><Link href={`/services/${service.slug}/`}>{service.name}</Link></li>)}
            </ul>
          </nav>
          <nav aria-label="Company">
            <p className="footer-nav-title">Company</p>
            <ul className="footer-list">
              <li><Link href="/about/">About the crew</Link></li>
              <li><Link href="/projects/">Project journal</Link></li>
              <li><Link href="/#craft">Process &amp; craft</Link></li>
              <li><Link href="/#consult">Arrange a visit</Link></li>
            </ul>
          </nav>
          <div>
            <p className="footer-nav-title">Where we work</p>
            <ul className="footer-list footer-towns">
              {site.towns.map((town) => <li key={town}>{town}</li>)}
            </ul>
          </div>
        </div>
        <div className="footer-legal">
          <p>Collingwood and The Blue Mountains, Ontario</p>
          <p>{'© '}{new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  )
}
