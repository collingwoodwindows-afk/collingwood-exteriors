export type Photo = { src: string; alt: string }

export const caseStudies = [
  {
    slug: 'flagstone-entry',
    title: 'Flagstone entry walk',
    type: 'Custom stonework',
    summary: 'Irregular flagstone links the covered entrance to the approach. The close-up shows how differently shaped pieces fit together.',
    cover: { src: '/work/flagstone-walk.webp', alt: 'An irregular flagstone path running toward a covered entrance' },
    detail: { src: '/work/stone-detail.webp', alt: 'Close-up of the fitted edges and texture of natural stone' },
  },
  {
    slug: 'stone-porch',
    title: 'Stone-clad porch and steps',
    type: 'Custom stonework',
    summary: 'Stone columns frame the porch and repeat the masonry used around the broad entry steps.',
    cover: { src: '/work/stone-porch.webp', alt: 'Stone columns framing a covered porch with wide front steps' },
    detail: { src: '/work/stone-columns.webp', alt: 'Stone base and cap details along the porch' },
  },
  {
    slug: 'flagstone-terrace',
    title: 'Garden flagstone terrace',
    type: 'Custom stonework',
    summary: 'Broad flagstones create an outdoor seating area framed by garden planting.',
    cover: { src: '/work/flagstone-terrace.webp', alt: 'Flagstone terrace set within a garden' },
  },
]

export function getCaseStudy(slug: string) {
  return caseStudies.find((project) => project.slug === slug)
}
