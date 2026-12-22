/*
 * Project journal entries written up in the Harvest Table blog's long-form layout.
 * Drafts built from each entry's existing facts in lib/projects.ts; to be reviewed
 * and deepened by Mike before publishing.
 */

export type StoryPhoto = { src: string; alt: string; caption?: string }

export type StoryChapter = {
  id?: string
  title: string
  paras: string[]
  lead?: boolean
  float?: StoryPhoto
  floatSide?: 'left' | 'right'
  quote?: string
  wide?: StoryPhoto
  grid?: StoryPhoto[]
  gridLandscape?: boolean
  notes?: [string, string][]
}

export type Story = {
  slug: string
  title: string
  dek: string
  byline: string
  dateline?: string
  cover: StoryPhoto
  stages: { href: string; label: string; sub: string; photo: StoryPhoto }[]
  chapters: StoryChapter[]
  bandAfter: number
  band?: { id: string; title: string; paras: string[]; list: [string, string][]; photo: StoryPhoto }
  closing?: { text: string; by?: string }
  foot: { title: string; body: string; tags: string[] }
}

const area = 'in Barrie, Collingwood and the surrounding area. Get in touch to talk about your project.'

const granite: Story = {
  slug: 'granite-entry-court',
  title: 'A Granite Entry Built to Stay Flat',
  dek: 'How we turned a muddy gravel path into a 14 m hand-cut granite approach that has come through a Georgian Bay winter without moving.',
  byline: 'Mike Cullen, Cullen Contracting',
  dateline: 'Collingwood · 2025 · 4 weeks',
  cover: { src: '/work/entry-cover.webp', alt: 'Flagstone and gravel at the entrance beneath a timber canopy' },
  stages: [
    { href: '#survey', label: 'The survey', sub: 'Follow the water', photo: { src: '/work/entry-layout.webp', alt: '' } },
    { href: '#base', label: 'The base', sub: 'Below the frost', photo: { src: '/work/30.jpg', alt: '' } },
    { href: '#stone', label: 'The stone', sub: 'Every pallet opened', photo: { src: '/work/entry-laying.webp', alt: '' } },
    { href: '#laying', label: 'The joints', sub: 'Cut by hand', photo: { src: '/work/entry-joints.webp', alt: '' } },
    { href: '#finish', label: 'The edge', sub: 'Water, handled', photo: { src: '/work/entry-border.webp', alt: '' } },
  ],
  chapters: [
    {
      title: 'A path that turned to mud every spring',
      lead: true,
      paras: [
        'The owners had a new timber-frame home and a gravel path that turned to mud every spring. They wanted an entry that looked like it had always been there: natural granite, no saw-cut edges, and no step up from the drive.',
        'The site sits on clay, with roof runoff falling straight onto the path line. A patio laid on sand here would have heaved within two winters, so the base and the water had to be solved before any stone was chosen.',
      ],
    },
    {
      id: 'survey',
      title: 'Reading the water first',
      float: { src: '/work/entry-layout.webp', alt: 'Granite pieces arranged around the covered entry before fitting', caption: 'Laying out the line around the covered entry.' },
      paras: [
        'We shot grades from the porch slab to the drive, taking a laser reading every two metres, and marked exactly where the roof sheds water off the eaves.',
        'That drip line decided the layout. The path was moved 300 mm off it, so runoff lands in stone, not under it. The final line was staked out with the owners on site before any digging started.',
      ],
    },
    {
      id: 'base',
      title: 'A base that won’t heave',
      float: { src: '/work/30.jpg', alt: 'Steel screed rails set across the compacted base', caption: 'Steel screed rails set to the porch slab.' },
      floatSide: 'left',
      paras: [
        'The clay was dug out to 300 mm and hauled off site. Non-woven fabric went down first to keep the clay and the base apart.',
        'On top of that, 200 mm of HPB was compacted in two lifts, then screeded on steel rails set to the porch slab, running a 2% fall away from the foundation.',
      ],
      quote: 'Most patios fail from the base, not the stone.',
    },
  ],
  bandAfter: 3,
  band: {
    id: 'stone',
    title: 'Choosing every stone',
    paras: [
      'Every pallet of Muskoka granite was opened and the stone laid out on the lawn. We graded it for thickness and colour across the whole job, so the finished field reads as one surface rather than pallet by pallet.',
    ],
    list: [
      ['Thickness checked', 'Any piece under 40 mm went back.'],
      ['The best saved for last', 'The largest stones were kept for the porch threshold.'],
      ['Colour balanced', 'Tones spread across the full run, not grouped by pallet.'],
    ],
    photo: { src: '/work/entry-laying.webp', alt: 'Granite pieces of different sizes arranged beside the timber porch posts', caption: 'The stone laid out beside the porch before fitting.' },
  },
} as Story

granite.chapters.push(
  {
    id: 'laying',
    title: 'Hand-cut, stone by stone',
    paras: [
      'Each stone was scribed to the one beside it and chiselled to fit. There are no saw-cut straight edges anywhere in the field, and the joints are held under 15 mm.',
      'Every stone was set and checked with a level before the next one went down.',
    ],
    quote: 'It is the slowest part of the job, and the reason the joints stay tight across the whole field.',
    grid: [
      { src: '/work/entry-joints.webp', alt: 'Close view of the fitted stone and gravel border', caption: 'Joints scribed and held under 15 mm.' },
      { src: '/work/entry-finish-detail.webp', alt: 'Close detail of the gravel and fitted granite', caption: 'Fitted granite against the stone-chip joints.' },
    ],
  },
  {
    id: 'finish',
    title: 'Sending the water somewhere else',
    float: { src: '/work/entry-border.webp', alt: 'Finished stone edge beside the gravel border', caption: 'River stone border over the perforated pipe.' },
    paras: [
      'Along the runoff side, a 100 mm perforated pipe was bedded in clear stone and run to daylight, then capped with washed river stone. The edge is bedded, with no plastic edge restraint.',
      'The joints were swept full of stone chip. We came back after the first freeze to check every edge.',
    ],
    notes: [
      ['Length', '14.5 m'],
      ['Width', '1.8 m to 3.2 m at the porch'],
      ['Stone', 'Muskoka granite, 50 mm cleft'],
      ['Base', '200 mm HPB, compacted in two lifts'],
      ['Fall', '2% away from the foundation'],
      ['Joints', 'Hand-scribed, under 15 mm, stone chip'],
      ['Drainage', 'Washed river stone border over perforated pipe'],
      ['Edge', 'Bedded, no plastic edge restraint'],
    ],
  },
  {
    title: 'The finished entry',
    paras: ['The entry has been through a full Georgian Bay winter with no movement and no standing water at the door. Runoff now ends up in the border, not under the stone.'],
    wide: { src: '/work/entry-outcome.webp', alt: 'Granite entry viewed from the lawn in front of the timber canopy', caption: 'The granite entry from the lawn.' },
  },
)

const deck: Story = {
  slug: 'lakeside-deck',
  title: 'A Deck That Works Like an Outdoor Room',
  dek: 'Broad timber steps, built-in seating and a dark privacy screen, fitted into a compact footprint between the house and the patio.',
  byline: 'Mike Cullen, Cullen Contracting',
  dateline: 'Southern Georgian Bay',
  cover: { src: '/work/deck-finished-wide.webp', alt: 'Finished timber deck with broad steps, seating and privacy screen' },
  stages: [
    { href: '#perimeter', label: 'The perimeter', sub: 'Meeting the house', photo: { src: '/work/deck-trim.webp', alt: '' } },
    { href: '#steps', label: 'The steps', sub: 'Down to the patio', photo: { src: '/work/deck-wide-steps.webp', alt: '' } },
    { href: '#screen', label: 'The screen', sub: 'Defining the edge', photo: { src: '/work/deck-screen-outer.webp', alt: '' } },
    { href: '#seating', label: 'The seating', sub: 'A place to gather', photo: { src: '/work/deck-seating.webp', alt: '' } },
  ],
  chapters: [
    {
      title: 'Room to sit and gather',
      lead: true,
      paras: [
        'The brief was simple: connect the house to the patio, with enough space to sit and gather.',
        'The challenge was the footprint. The deck, steps, seating and screening all had to share a compact space, so the edges and transitions do most of the work.',
      ],
    },
    {
      id: 'perimeter',
      title: 'Where the deck meets the house',
      float: { src: '/work/deck-trim.webp', alt: 'Timber boards meeting the wall at the edge of the deck', caption: 'The deck edge where it passes the existing wall.' },
      paras: [
        'The deck edge follows the existing wall. That junction shows where the new surface meets the house.',
      ],
    },
    {
      id: 'steps',
      title: 'Steps as wide as the deck',
      float: { src: '/work/deck-wide-steps.webp', alt: 'Wide timber steps meeting the existing patio', caption: 'Broad timber steps down to the patio.' },
      floatSide: 'left',
      paras: [
        'Rather than a narrow stair, broad timber steps carry the deck out to the patio. They make the entry usable across the full width.',
      ],
    },
  ],
  bandAfter: 3,
  band: {
    id: 'screen',
    title: 'A room without walls',
    paras: [
      'The dark privacy screen defines the outside edge of the seating area. Together with the built-in seat, it turns one corner of the deck into a sheltered place to sit.',
    ],
    list: [
      ['Wide steps', 'Carry the deck out to the patio across its full width.'],
      ['Privacy screen', 'Sets the outside edge of the seating area.'],
      ['Built-in seating', 'A timber seat tucked against the screen.'],
    ],
    photo: { src: '/work/deck-screen-outer.webp', alt: 'Dark privacy screening and timber framing viewed from outside', caption: 'The screen and framing from outside.' },
  },
} as Story

deck.chapters.push(
  {
    id: 'seating',
    title: 'Fitting the seat',
    float: { src: '/work/deck-seating.webp', alt: 'Built-in timber seating beside the dark screen', caption: 'Built-in timber seating beside the screen.' },
    paras: [
      'The timber seat and the screens around it give the terrace a place to gather.',
    ],
    notes: [['Details', 'Wide steps, privacy screen and built-in seating']],
  },
  {
    title: 'The finished deck',
    paras: ['The finished deck opens over broad steps to the patio, with a screened corner for seating.'],
    wide: { src: '/work/deck-finished-wide.webp', alt: 'Finished timber deck with broad steps, seating and privacy screen', caption: 'Steps, screen and seating together.' },
  },
)

const porch: Story = {
  slug: 'stone-porch',
  title: 'A Stone Porch That Moves With the House',
  dek: 'Six structural columns and an 11 m porch wall clad in natural stone, with new poured steps capped in dark stone treads.',
  byline: 'Mike Cullen, Cullen Contracting',
  dateline: 'The Blue Mountains · 2024 · 5 weeks',
  cover: { src: '/work/01.jpg', alt: 'Front porch with stone-clad columns, dark stone caps and poured concrete steps' },
  stages: [
    { href: '#columns', label: 'The columns', sub: 'Lath and scratch coat', photo: { src: '/work/43.jpg', alt: '' } },
    { href: '#veneer', label: 'The veneer', sub: 'Corners alternated', photo: { src: '/work/46.jpg', alt: '' } },
    { href: '#steps', label: 'The steps', sub: 'Pinned to the house', photo: { src: '/work/52.jpg', alt: '' } },
    { href: '#finished', label: 'The porch', sub: 'Part of the house', photo: { src: '/work/07.jpg', alt: '' } },
  ],
  chapters: [
    {
      title: 'Bare concrete and temporary steps',
      lead: true,
      paras: [
        'This was a new build with bare concrete columns and temporary wood steps. The owners wanted the porch to carry the same stone as the house foundation, with steps that feel like part of the building.',
        'Stone veneer on a column fails at the corners first, and steps poured against a new foundation can settle away from it. Both had to be built so they move together with the house.',
      ],
    },
    {
      id: 'columns',
      title: 'Preparing the columns',
      float: { src: '/work/43.jpg', alt: 'Combed mortar scratch coat over lath on a porch column', caption: 'A combed scratch coat over galvanized lath.' },
      paras: [
        'Every column was wrapped in a water-resistive barrier and galvanized lath, fixed at 150 mm, then given a combed scratch coat and left to cure.',
        'The veneer is keyed into the wall, not stuck to bare concrete.',
      ],
    },
  ],
  bandAfter: 2,
  band: {
    id: 'veneer',
    title: 'Laying the veneer',
    paras: [
      'Stone was laid from the bottom corner up, with corner pieces alternating each course. No vertical seam shows from the drive.',
    ],
    list: [
      ['Corners alternated', 'Corner units switch direction course by course.'],
      ['Back-buttered', 'Every stone buttered on the back so there are no voids.'],
      ['Finished joints', 'Joints raked and brushed.'],
    ],
    photo: { src: '/work/46.jpg', alt: 'Stone veneer laid around a column base, corner units alternated', caption: 'Corner units alternated at a column base.' },
  },
} as Story

porch.chapters.push(
  {
    id: 'steps',
    title: 'Steps pinned to the foundation',
    float: { src: '/work/52.jpg', alt: 'Dark stone treads capping the poured concrete steps', caption: 'Dark stone treads over the poured steps.' },
    floatSide: 'left',
    paras: [
      'The steps were poured into site-built forms and doweled to the foundation with rebar, so they cannot settle away from the house.',
      'Dark stone treads were set on top with a slight fall forward to shed water, in a thermal finish for grip in winter.',
    ],
    notes: [
      ['Columns', '6, each 610 mm square'],
      ['Porch wall', '11 m run'],
      ['Steps', '3 treads, 1.8 m wide'],
      ['Veneer', 'Rock-faced natural stone'],
      ['Substrate', 'Lath and combed scratch coat'],
      ['Treads', 'Dark stone, 50 mm, thermal finish'],
    ],
  },
  {
    id: 'finished',
    title: 'The finished porch',
    paras: ['The porch now reads as part of the house rather than an addition, and the steps have not moved since they were set.'],
    wide: { src: '/work/07.jpg', alt: 'Stone-faced columns and porch wall with dark stone treads over the steps', caption: 'Stone columns, porch wall and dark treads.' },
  },
)

const patio: Story = {
  slug: 'patio-restoration',
  title: 'A Herringbone Patio, Edge to Edge',
  dek: 'A herringbone field with a defined edge, carried across the full terrace so it reads as one surface from the rear doors to the garden.',
  byline: 'Mike Cullen, Cullen Contracting',
  dateline: 'Southern Georgian Bay',
  cover: { src: '/work/patio-complete.webp', alt: 'Finished herringbone patio beside a dark exterior' },
  stages: [
    { href: '#field', label: 'The field', sub: 'Starting lines', photo: { src: '/work/patio-base.webp', alt: '' } },
    { href: '#pattern', label: 'The pattern', sub: 'The early rows', photo: { src: '/work/patio-field.webp', alt: '' } },
    { href: '#border', label: 'The border', sub: 'Stone to lawn', photo: { src: '/work/patio-edge.webp', alt: '' } },
    { href: '#finished', label: 'The patio', sub: 'One continuous field', photo: { src: '/work/patio-complete.webp', alt: '' } },
  ],
  chapters: [
    {
      title: 'A terrace outside the rear doors',
      lead: true,
      paras: [
        'The brief was to shape a paved terrace alongside the rear doors and carry the pattern across the full surface.',
        'Herringbone is unforgiving. The diagonal pattern has to land cleanly at the house, around the lawn edge and along the border, and every one of those lines is decided by where the first rows go down.',
      ],
    },
    {
      id: 'field',
      title: 'Preparing the field',
      float: { src: '/work/patio-base.webp', alt: 'Prepared patio base with the first rows of pavers', caption: 'The prepared base with the first rows going down.' },
      paras: [
        'The work began with an open base and enough room to establish the starting lines.',
      ],
    },
  ],
  bandAfter: 2,
  band: {
    id: 'pattern',
    title: 'Laying the pattern',
    paras: [
      'The arrangement of the early rows determines where the diagonal joints meet the perimeter.',
    ],
    list: [
      ['At the house', 'The pattern meets the rear wall cleanly.'],
      ['Around the lawn', 'The diagonal follows the edge of the grass.'],
      ['Along the border', 'The perimeter finishes every cut.'],
    ],
    photo: { src: '/work/patio-field.webp', alt: 'Herringbone paving field with the border taking shape', caption: 'The herringbone field with the border taking shape.' },
  },
} as Story

patio.chapters.push(
  {
    id: 'border',
    title: 'Fitting the border',
    float: { src: '/work/patio-edge.webp', alt: 'Broad view of the herringbone field and its edge', caption: 'The field and its edge.' },
    floatSide: 'left',
    paras: ['The perimeter finishes the pattern and defines the change from stone to lawn.'],
    notes: [
      ['Pattern', 'Herringbone'],
      ['Edges', 'Defined perimeter bordering the lawn and house'],
    ],
  },
  {
    id: 'finished',
    title: 'The finished patio',
    paras: ['The finished patio reads as one continuous field from the rear doors to the garden edge.'],
    wide: { src: '/work/patio-complete.webp', alt: 'Finished herringbone patio beside a dark exterior', caption: 'One continuous field from the doors to the garden.' },
  },
)

for (const s of [granite, deck, porch, patio]) {
  s.foot = { title: 'Planning a project?', body: `We build stonework, railings, lighting and decks across Collingwood, The Blue Mountains and southern Georgian Bay. Walk the property with us and we will talk it through.`, tags: ['Landscaping and hardscape', 'Natural stone', 'Decks and timber'] }
}

export const stories: Record<string, Story> = Object.fromEntries([granite, deck, porch, patio].map((s) => [s.slug, s]))
