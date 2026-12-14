import { HomeEditorial } from '@/components/site/home-editorial'
import { ConsultForm } from '@/components/site/consult-form'
import { JsonLd, businessJsonLd } from '@/lib/seo'
export default function Page() {
  return <main id="main-content" tabIndex={-1}><JsonLd data={businessJsonLd()}/><HomeEditorial/><ConsultForm/></main>
}
