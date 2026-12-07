import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'
import { services } from '@/lib/services'
import { caseStudies } from '@/lib/projects'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number) => ({ url: site.url + path, priority })
  return [
    page('/', 1),
    ...services.map((s) => page(`/services/${s.slug}/`, s.slug === 'railings' ? 0.9 : 0.8)),
    page('/projects/', 0.7),
    ...caseStudies.map((c) => page(`/projects/${c.slug}/`, 0.6)),
    page('/about/', 0.5),
  ]
}
