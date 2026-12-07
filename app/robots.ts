import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'
import { isReview } from '@/lib/seo'

export const dynamic = 'force-static'

// The review host stays out of search results; the production domain invites crawlers in.
export default function robots(): MetadataRoute.Robots {
  if (isReview) return { rules: { userAgent: '*', disallow: '/' } }
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${site.url}/sitemap.xml` }
}
