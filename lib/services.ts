export const services = [
  {
    slug: 'natural-stone',
    name: 'Custom stonework',
    line: 'Natural stone patios, entries and steps fitted to the house and the way you use it.',
    points: ['Stone selection and layout'],
    img: { src: '/work/flagstone-terrace.webp', alt: 'Natural flagstone terrace bordered by planting' },
    method: [
      { title: 'Walk the site', body: 'Review access, existing surfaces and transitions between the house and garden.' },
      { title: 'Choose the stone', body: 'Compare texture, colour and laying patterns against the architecture.' },
      { title: 'Plan the installation', body: 'Agree on levels, edges, steps and finish before the work begins.' },
    ],
    scope: ['Flagstone patios', 'Entry walks', 'Steps and landings', 'Stone-clad porches and columns', 'Stone restoration'],
    related: ['flagstone-entry'],
  },
  {
    slug: 'landscape-lighting',
    name: 'Architectural lighting',
    line: 'Premium fixtures from our specialist supplier, placed to reveal the stonework and guide you after dark.',
    points: ['Fixture selection, placement and control'],
    img: { src: '/work/lighting-concept.webp', alt: 'Design concept for low-level lights along a stone path' },
    imageNote: 'Lighting design concept',
    method: [
      { title: 'Map the routes', body: 'Identify the steps, entries and walkways people use after dark.' },
      { title: 'Choose the fixtures', body: 'Review finishes and fixture options with our specialist lighting supplier.' },
      { title: 'Plan the effect', body: 'Set beam direction, warmth and switching zones around the architecture and landscape.' },
    ],
    scope: ['Path and step lighting', 'Stone and masonry accents', 'Entry lighting', 'Outdoor seating areas'],
    related: ['stone-porch'],
  },
  {
    slug: 'railings',
    name: 'Custom railings',
    line: 'Refined guards and handrails sized for the stairs, terrace or deck they belong to.',
    points: ['Material, profile and mounting'],
    img: { src: '/work/railing-concept.webp', alt: 'Design concept for a glass guard along a stone terrace' },
    imageNote: 'Railing design concept',
    method: [
      { title: 'Measure the space', body: 'Review dimensions, level changes and the condition of the surface receiving the railing.' },
      { title: 'Compare the options', body: 'Choose profiles and finishes around sightlines, maintenance and the look of the home.' },
      { title: 'Resolve the details', body: 'Confirm mounting, transitions, handrail placement and project-specific guard requirements.' },
    ],
    scope: ['Stair handrails', 'Deck guards', 'Porch railings', 'Terrace railings'],
    related: [],
  },
]

export function getService(slug: string) {
  return services.find((service) => service.slug === slug)
}
