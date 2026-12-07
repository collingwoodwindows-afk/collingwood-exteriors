import { ProcessShowcase } from '@/components/site/process-showcase'
import { Hero } from '@/components/site/hero'
import { Services } from '@/components/site/services'
import { CaseStudies } from '@/components/site/case-studies'
import { ConsultForm } from '@/components/site/consult-form'
import { CarePlan } from '@/components/site/care-plan'
import { site } from '@/lib/site'
export default function Page() {
  return (
    <main id="main-content" tabIndex={-1}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'GeneralContractor', name: site.name, description: site.description, areaServed: site.towns }) }} />
      <Hero />
      <Services />
      <CaseStudies />
      <ProcessShowcase />
      <CarePlan />
      <ConsultForm />
    </main>
  )
}
