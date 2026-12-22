import { ProcessShowcase } from '@/components/site/process-showcase'
import { Hero } from '@/components/site/hero'
import { Services } from '@/components/site/services'
import { CaseStudies } from '@/components/site/case-studies'
import { ConsultForm } from '@/components/site/consult-form'
import { Lighting } from '@/components/site/lighting'
import { Railings } from '@/components/site/railings'
import { JsonLd, businessJsonLd } from '@/lib/seo'
export default function Page() {
  return <main id="main-content" tabIndex={-1}><JsonLd data={businessJsonLd()}/><Hero/><CaseStudies/><Services/><Railings/><ProcessShowcase/><Lighting/><ConsultForm/></main>
}
