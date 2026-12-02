import { Hero } from '@/components/site/hero'
import { Services } from '@/components/site/services'
import { CaseStudies } from '@/components/site/case-studies'
import { ConsultForm } from '@/components/site/consult-form'
import { site } from '@/lib/site'
export default function Page() {
  return <main><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'GeneralContractor',name:site.name,description:site.description,areaServed:site.towns})}}/><Hero/><Services/><CaseStudies/><ConsultForm/></main>
}
