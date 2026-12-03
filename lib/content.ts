export type Category = 'Flagstone' | 'Custom Tables' | 'Shoreline & Restoration'

export type Photo = { src: string; alt: string }

export type Project = {
  id: string
  title: string
  place: string
  category: Category
  cover: Photo
  wide: Photo[]
  details: Photo[]
  dimensions: { label: string; value: string }[]
  notes: string[]
}

const p = (n: string, alt: string): Photo => ({ src: `/work/${n}.jpg`, alt })

export const projects: Project[] = [
  {
    id: 'entry-walk',
    title: 'Granite entry walk',
    place: 'Collingwood, Ontario',
    category: 'Flagstone',
    cover: p('13', 'Granite flagstone walkway running from under a covered porch out to the gravel drive'),
    wide: [
      p('13', 'Granite flagstone walkway finished from under the porch out to the drive'),
      p('20', 'Finished granite flagstone walkway with a river rock border down one side'),
      p('17', 'Granite flagstone walkway laid on compacted screenings, running out from the covered entry'),
    ],
    details: [
      p('04', 'Hand-cut granite flagstone fitted tight, the narrow joints swept full with stone chip'),
      p('22', 'Close fit between granite flagstones, each edge chiselled to follow the stone beside it'),
      p('38', 'Granite faces and swept joints seen close up, natural cleft texture'),
    ],
    dimensions: [
      { label: 'Length', value: '14.5 m' },
      { label: 'Width', value: '1.8 to 3.2 m' },
      { label: 'Stone', value: 'Muskoka granite, 50 mm' },
      { label: 'Base', value: '200 mm HPB, compacted' },
    ],
    notes: [
      'Every stone was scribed and chiselled to the one beside it, so joints stay under 15 mm across the whole field.',
      'Steel screed rails ran the bedding level to the porch slab before a single stone went down.',
      'A washed river-stone border takes roof runoff away from the edge instead of under it.',
    ],
  },
  {
    id: 'porch-columns',
    title: 'Stone-clad porch and columns',
    place: 'Georgian Bay, Ontario',
    category: 'Flagstone',
    cover: p('01', 'Front porch with stone-clad columns and dark stone caps over poured concrete steps'),
    wide: [
      p('01', 'Front porch with stone-clad columns, dark stone caps and poured concrete steps'),
      p('07', 'Stone-faced columns and porch wall with dark stone treads over the steps'),
      p('51', 'Stone-clad columns and the low porch wall taking shape'),
    ],
    details: [
      p('43', 'Combed mortar scratch coat over lath on a porch column'),
      p('46', 'Stone veneer laid around a column base, corner units alternated course by course'),
      p('52', 'Dark stone treads capping the poured concrete steps'),
    ],
    dimensions: [
      { label: 'Columns', value: '6, each 610 mm square' },
      { label: 'Porch run', value: '11 m' },
      { label: 'Treads', value: '3 steps, 1.8 m wide' },
      { label: 'Veneer', value: 'Rock-faced natural stone' },
    ],
    notes: [
      'Lath and a combed scratch coat on every column, so the veneer is keyed in rather than stuck on.',
      'Corner units alternate course by course, so no vertical seam shows from the drive.',
      'Treads were poured into site-built forms and capped in dark stone to match the house wall.',
    ],
  },
  {
    id: 'shade-path',
    title: 'Shade garden path and arbour',
    place: 'Barrie, Ontario',
    category: 'Flagstone',
    cover: p('28', 'Flagstone path winding through a shade garden, edged with fieldstone boulders'),
    wide: [
      p('28', 'Flagstone path winding through the shade garden with a gravel margin'),
      p('19', 'Peeled log post-and-beam arbour set over an irregular flagstone walkway'),
    ],
    details: [p('65', 'Peeled log arbour at the garden entry, a heavy log header over the flagstone')],
    dimensions: [
      { label: 'Path', value: '22 m, 1.2 m wide' },
      { label: 'Arbour', value: '2.6 m clear' },
      { label: 'Stone', value: 'Irregular flagstone' },
      { label: 'Edging', value: 'Fieldstone boulders' },
    ],
    notes: [
      'The path follows the existing roots, not a straight line, so no mature tree was cut back.',
      'The arbour posts sit on buried footings below frost, so the header will not rack.',
    ],
  },
  {
    id: 'armour-patio',
    title: 'Armour-stone edged patio',
    place: 'Georgian Bay, Ontario',
    category: 'Flagstone',
    cover: p('64', 'Irregular flagstone patio with tight joints, edged in armour stone beside a board fence'),
    wide: [p('64', 'Irregular flagstone patio edged in armour stone alongside a wood board fence')],
    details: [p('26', 'River rock drainage border set tight against the finished flagstone edge')],
    dimensions: [
      { label: 'Area', value: '38 m²' },
      { label: 'Edge', value: 'Armour stone, single course' },
      { label: 'Joints', value: 'Polymeric, under 15 mm' },
    ],
    notes: ['The armour stone holds the field in place, so no concrete edge restraint is hidden under the lawn.'],
  },
  {
    id: 'oak-trestle',
    title: 'White oak trestle table',
    place: 'Thornbury, Ontario',
    category: 'Custom Tables',
    cover: { src: '/work/harvest-journal-26.webp', alt: 'Solid white oak trestle dining table on a granite flagstone patio' },
    wide: [{ src: '/work/harvest-journal-26.webp', alt: 'White oak trestle table set on a flagstone patio' }],
    details: [
      { src: '/work/harvest-joinery.webp', alt: 'Hand-cut mortise and tenon joint in an oak table leg' },
      { src: '/work/harvest-finish.webp', alt: 'Penetrating oil being rubbed into the planed oak top' },
    ],
    dimensions: [
      { label: 'Top', value: '2.4 m × 1.0 m' },
      { label: 'Thickness', value: '64 mm' },
      { label: 'Seats', value: '8 to 10' },
      { label: 'Timber', value: 'Air-dried white oak' },
    ],
    notes: [
      'No metal brackets: the base is drawbored mortise and tenon, pinned with oak pegs.',
      'The top floats on buttons so it can move with the seasons without splitting.',
      'Finished in penetrating oil that can be renewed outdoors, not a film that peels.',
    ],
  },
  {
    id: 'oak-slabs',
    title: 'Live-edge harvest bench and table',
    place: 'Collingwood, Ontario',
    category: 'Custom Tables',
    cover: { src: '/work/harvest-raw.webp', alt: 'Rough-sawn white oak slabs air drying in a wood shop' },
    wide: [{ src: '/work/harvest-raw.webp', alt: 'Stickered white oak slabs drying in the shop' }],
    details: [{ src: '/work/harvest-joinery.webp', alt: 'Mortise and tenon layout on a heavy oak leg' }],
    dimensions: [
      { label: 'Table', value: '2.0 m × 0.9 m' },
      { label: 'Bench', value: '1.8 m' },
      { label: 'Drying', value: '18 months air, then shop' },
    ],
    notes: ['Slabs are milled from one log and kept in sequence, so the grain runs on from table to bench.'],
  },
  {
    id: 'patio-restoration',
    title: 'Flagstone patio restoration',
    place: 'Georgian Bay, Ontario',
    category: 'Shoreline & Restoration',
    cover: p('24', 'Flagstone patio washed clean, edged by a stacked stone wall'),
    wide: [p('24', 'Flagstone patio washed clean, irregular stones tight jointed'), p('39', 'Patio part way through pressure washing')],
    details: [p('40', 'Weeds and debris pulled from the joints before washing')],
    dimensions: [
      { label: 'Area', value: '64 m²' },
      { label: 'Joints', value: 'Raked, refilled, sealed' },
      { label: 'Schedule', value: 'Spring and fall' },
    ],
    notes: [
      'Joints are raked out by hand before washing, so the stone is not blasted loose.',
      'Lifted stones are reset on fresh screenings, not shimmed with sand.',
    ],
  },
  {
    id: 'shoreline-dock',
    title: 'Shoreline dock rebuild',
    place: 'Georgian Bay, Ontario',
    category: 'Shoreline & Restoration',
    cover: p('63', 'Rebuilt dock following the shoreline, with timber steps down to the gravel'),
    wide: [
      p('63', 'The rebuilt dock follows the shoreline with timber steps to the gravel'),
      p('02', 'New decking runs the full length of the pier past the covered slips'),
      p('62', 'A wide decked landing boarded out at the head of the channel'),
    ],
    details: [
      p('12', 'Dock deck framed tight around the piling, with a cleat set flush at the edge'),
      p('57', 'Dock stripped back to its timber cribbing'),
    ],
    dimensions: [
      { label: 'Decking', value: '140 m of run' },
      { label: 'Slips', value: '3 covered' },
      { label: 'Cribbing', value: 'Inspected, kept' },
    ],
    notes: ['Sound cribbing was kept and only the framing above it was replaced, which saved the shoreline permit.'],
  },
]

export const categories: ('All' | Category)[] = ['All', 'Flagstone', 'Custom Tables', 'Shoreline & Restoration']

export type Step = { title: string; photo: Photo; note: string; detail: string }

export const process: Record<'flagstone' | 'tables', Step[]> = {
  flagstone: [
    {
      title: 'Select the stone',
      photo: { src: '/work/entry-layout.webp', alt: 'Granite laid out around a covered timber entry before fitting' },
      note: 'Pallets are opened and every piece is set out on the lawn before anything is cut.',
      detail: 'We pick for thickness and colour across the whole field, not pallet by pallet. A stone under 40 mm goes back.',
    },
    {
      title: 'Build the base',
      photo: p('30', 'Steel screed rails set on the compacted base to run the bedding level'),
      note: '200 mm of HPB, compacted in lifts, then screeded on steel rails.',
      detail: 'Most patios fail from the base, not the stone. We run a 2% fall away from the house and check it with a level every few metres.',
    },
    {
      title: 'Hand-cut every joint',
      photo: p('22', 'Each flagstone edge chiselled to follow the stone beside it'),
      note: 'Each edge is scribed and chiselled to the stone beside it.',
      detail: 'No saw-cut straight lines and no wide sand joints filling the gaps. That is slower, and it is the reason the field stays tight.',
    },
    {
      title: 'Set, sweep and finish',
      photo: p('20', 'Finished granite flagstone walkway with a river rock border'),
      note: 'Joints swept full of stone chip, edges bedded and drained.',
      detail: 'A river-stone border or armour edge takes water away from the field. We come back after the first freeze to check it.',
    },
  ],
  tables: [
    {
      title: 'Inspect the boards',
      photo: { src: '/work/harvest-raw.webp', alt: 'Long timber board set on workshop stands' },
      note: 'Start with the timber. Each board offers clues about the condition of the surface and the edges.',
      detail: 'The full length is laid out so the faces and edges can be checked before the table goes back together.',
    },
    {
      title: 'Check the frame',
      photo: { src: '/work/harvest-joinery.webp', alt: 'Framing square against a timber support' },
      note: 'The base sets up everything above it.',
      detail: 'A framing square makes it easier to see how the support and adjoining rails meet.',
    },
    {
      title: 'Prepare the top',
      photo: { src: '/work/harvest-finish.webp', alt: 'Tabletop section beside workshop tools' },
      note: 'Work through the long surfaces and edges in sections.',
      detail: 'The workshop view shows how much room it takes to work across the full length of a harvest table.',
    },
    {
      title: 'See the finished table',
      photo: { src: '/work/harvest-journal-26.webp', alt: 'Finished whitewashed harvest table in the workshop' },
      note: 'The finished whitewash shows the original grain and age of the boards.',
      detail: 'See the full Harvest Table entry in the project journal for the detail photos.',
    },
  ],
}
