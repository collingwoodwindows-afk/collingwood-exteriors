export type Photo = { src: string; alt: string }

export type Phase = {
  name: string
  duration: string
  body: string
  points: string[]
  photos: Photo[]
}

export type CaseStudy = {
  slug: string
  title: string
  place: string
  year: string
  duration: string
  trades: string[]
  summary: string
  brief: string
  challenge: string
  cover: Photo
  specs: { label: string; value: string }[]
  phases: Phase[]
  outcome: string
  outcomePhoto: Photo
}

const jpg = (n: string, alt: string): Photo => ({ src: `/work/${n}.jpg`, alt })
const png = (n: string, alt: string): Photo => ({ src: `/work/${n}.png`, alt })

export const caseStudies: CaseStudy[] = [
  {
    slug: 'granite-entry-court',
    title: 'Granite entry court',
    place: 'Collingwood',
    year: '2025',
    duration: '4 weeks',
    trades: ['Natural stone', 'Drainage'],
    summary: 'A 14 m hand-cut granite approach from the drive to a covered timber entry, built on a drained base so it stays flat through the freeze.',
    brief:
      'The owners had a new timber-frame home and a gravel path that turned to mud every spring. They wanted an entry that looked like it had always been there: natural granite, no saw-cut edges, and no step up from the drive.',
    challenge:
      'The site sits on clay with roof runoff falling straight onto the path line. A patio laid on sand here would have heaved within two winters, so the base and the water had to be solved before any stone was chosen.',
    cover: jpg('20', 'Finished granite flagstone walkway running from a covered timber entry out to the lawn, with a river stone border'),
    specs: [
      { label: 'Length', value: '14.5 m' },
      { label: 'Width', value: '1.8 m to 3.2 m at the porch' },
      { label: 'Stone', value: 'Muskoka granite, 50 mm cleft' },
      { label: 'Base', value: '200 mm HPB, compacted in two lifts' },
      { label: 'Fall', value: '2% away from the foundation' },
      { label: 'Joints', value: 'Hand-scribed, under 15 mm, stone chip' },
      { label: 'Drainage', value: 'Washed river stone border over perforated pipe' },
      { label: 'Edge', value: 'Bedded, no plastic edge restraint' },
    ],
    phases: [
      {
        name: 'Survey and layout',
        duration: 'Days 1 to 2',
        body: 'We shot grades from the porch slab to the drive and marked where the roof sheds water. The path line was moved 300 mm off the drip line so runoff lands in stone, not under it.',
        points: ['Laser grades every 2 m', 'Drip line mapped from the eaves', 'Final line staked with the owners on site'],
        photos: [jpg('13', 'Granite flagstone laid out from under the covered porch toward the gravel drive')],
      },
      {
        name: 'Excavation and base',
        duration: 'Days 3 to 7',
        body: 'Clay was dug out to 300 mm and hauled away. Non-woven fabric went down first, then HPB compacted in two lifts and screeded on steel rails to a 2% fall.',
        points: ['300 mm excavation, clay removed off site', 'Non-woven fabric to separate the clay', 'Steel screed rails set to the porch slab'],
        photos: [jpg('30', 'Steel screed rails set across the compacted base to run the bedding level')],
      },
      {
        name: 'Stone selection',
        duration: 'Day 8',
        body: 'Every pallet was opened and the stone laid out on the lawn. We graded it for thickness and colour across the whole job, so the field reads as one surface rather than pallet by pallet.',
        points: ['Pieces under 40 mm sent back', 'Largest stones kept for the porch threshold', 'Colour balanced across the full run'],
        photos: [jpg('35', 'Granite flagstone set out on the grass and sorted before laying')],
      },
      {
        name: 'Hand-cut laying',
        duration: 'Days 9 to 18',
        body: 'Each stone was scribed to the one beside it and chiselled to fit. It is the slowest part of the job and the reason the joints stay tight across the whole field.',
        points: ['No saw-cut straight edges', 'Joints held under 15 mm', 'Each stone set and checked with a level'],
        photos: [
          jpg('22', 'Close fit between granite flagstones, each edge chiselled to follow the next'),
          jpg('04', 'Hand-cut granite flagstone fitted tight with narrow joints'),
        ],
      },
      {
        name: 'Drainage and finish',
        duration: 'Days 19 to 20',
        body: 'A perforated pipe was bedded in clear stone along the runoff side and capped with washed river stone. Joints were swept full of stone chip, and we came back after the first freeze to check every edge.',
        points: ['100 mm perforated pipe to daylight', 'River stone border over the pipe', 'Post-freeze inspection included'],
        photos: [jpg('17', 'Finished granite walkway with the drainage border running down one side')],
      },
    ],
    outcome:
      'The entry has been through a full Georgian Bay winter with no movement and no standing water at the door. Runoff now ends up in the border, not under the stone.',
    outcomePhoto: jpg('38', 'Granite faces and swept joints seen close up after the first winter'),
  },
  {
    slug: 'lakeside-deck',
    title: 'Lakeside deck and boardwalk',
    place: 'Georgian Bay',
    year: '2025',
    duration: '7 weeks',
    trades: ['Custom decks', 'Railings', 'Landscape lighting'],
    summary: 'A two-level hardwood deck on helical piles and 140 m of boardwalk to the water, with cable railings and lighting wired in during the framing.',
    brief:
      'An older cottage with a failing pressure-treated deck and a narrow path down to the water. The owners wanted somewhere to eat outside as a family of ten, and a safe walk to the dock after dark.',
    challenge:
      'Bedrock sits under a thin layer of soil, so poured footings were not practical, and the conservation authority limits disturbance near the shore. Every post had to go in without an excavator.',
    cover: png('deck-finished', 'Two-level hardwood deck with cable railings and wide stairs stepping down to granite flagstone'),
    specs: [
      { label: 'Deck area', value: '68 m² over two levels' },
      { label: 'Boardwalk', value: '140 m to the water' },
      { label: 'Decking', value: 'Ipe, 21 mm, hidden fasteners' },
      { label: 'Framing', value: 'Joists at 300 mm, taped on top' },
      { label: 'Footings', value: 'Helical steel piles, 34 in total' },
      { label: 'Railings', value: '316 stainless cable, oak cap' },
      { label: 'Lighting', value: '12 V riser and post lights, 2700K' },
      { label: 'Permits', value: 'Building and conservation authority' },
    ],
    phases: [
      {
        name: 'Design and permits',
        duration: 'Weeks 1 to 2',
        body: 'We drew the deck to the cottage floor height so there is no step out the door, and split it into two levels to follow the rock. Drawings went to the township and the conservation authority together.',
        points: ['Level with the interior floor', 'Lower level sized for a table of ten', 'Joint permit submission'],
        photos: [jpg('57', 'The old dock and deck stripped back to inspect the timber below')],
      },
      {
        name: 'Piles and framing',
        duration: 'Weeks 3 to 4',
        body: 'Helical piles were driven by hand-held machine to refusal on the bedrock, so nothing had to be dug near the shore. The frame went in at 300 mm centres, with butyl tape on every joist to stop rot at the fasteners.',
        points: ['34 helical piles, torque logged on each', 'Joists at 300 mm for hardwood', 'Joist tape on every top edge'],
        photos: [png('deck-framing', 'Deck joists on helical steel piles with black joist tape on every top edge')],
      },
      {
        name: 'Wiring in the frame',
        duration: 'Week 4',
        body: 'Low-voltage cable was run through the open framing before a board went down, with a riser light on every stair and posts along the boardwalk. Doing it now means no surface conduit and nothing to dig up later.',
        points: ['Cable run before decking', 'Riser light on every step', 'Timer and dimmer at the door'],
        photos: [png('lighting-fixture', 'Bronze low-voltage path light fixture set beside stone')],
      },
      {
        name: 'Decking and stairs',
        duration: 'Weeks 5 to 6',
        body: 'Ipe boards were picture-framed at the edges and fixed with hidden clips, so there are no screw heads underfoot. Stairs were set wide and shallow so they are easy to carry food down.',
        points: ['Picture-frame border boards', 'Hidden clip fasteners', 'Stairs at a 150 mm rise'],
        photos: [
          jpg('12', 'Decking framed tight around a piling, with a cleat set flush at the edge'),
          jpg('02', 'New decking running the full length of the boardwalk'),
        ],
      },
      {
        name: 'Railings and boardwalk',
        duration: 'Week 7',
        body: 'Cable railings went on the upper level, where the drop is over 600 mm, capped in white oak. The boardwalk follows the shoreline to a wide landing at the water.',
        points: ['Cable spaced under 100 mm', 'Oak cap oiled on site', 'Landing sized for chairs at the water'],
        photos: [jpg('63', 'The boardwalk following the shoreline down to the water with timber steps')],
      },
    ],
    outcome:
      'The family eats outside most nights from May to October. The walk to the dock is lit end to end, and no part of the deck needs staining.',
    outcomePhoto: jpg('62', 'Wide decked landing at the head of the channel'),
  },
  {
    slug: 'stone-porch',
    title: 'Stone-clad porch and columns',
    place: 'The Blue Mountains',
    year: '2024',
    duration: '5 weeks',
    trades: ['Natural stone', 'Railings'],
    summary: 'Six structural columns and an 11 m porch wall clad in natural stone, with new poured steps capped in dark stone treads.',
    brief:
      'A new build with bare concrete columns and temporary wood steps. The owners wanted the porch to carry the same stone as the house foundation, with steps that feel like part of the building.',
    challenge:
      'Stone veneer on a column fails at the corners first, and steps poured against a new foundation can settle away from it. Both had to be built so they move together with the house.',
    cover: jpg('01', 'Front porch with stone-clad columns, dark stone caps and poured concrete steps'),
    specs: [
      { label: 'Columns', value: '6, each 610 mm square' },
      { label: 'Porch wall', value: '11 m run' },
      { label: 'Steps', value: '3 treads, 1.8 m wide' },
      { label: 'Veneer', value: 'Rock-faced natural stone' },
      { label: 'Substrate', value: 'Lath and combed scratch coat' },
      { label: 'Treads', value: 'Dark stone, 50 mm, thermal finish' },
    ],
    phases: [
      {
        name: 'Prepare the columns',
        duration: 'Week 1',
        body: 'Every column was wrapped in a water barrier and galvanized lath, then given a combed scratch coat. The veneer is keyed into the wall, not stuck to bare concrete.',
        points: ['Water-resistive barrier', 'Galvanized lath, fixed at 150 mm', 'Scratch coat combed and cured'],
        photos: [jpg('43', 'Combed mortar scratch coat over lath on a porch column')],
      },
      {
        name: 'Lay the veneer',
        duration: 'Weeks 2 to 3',
        body: 'Stone was laid from the bottom corner up, with corner pieces alternating each course. No vertical seam shows from the drive, and every course is back-buttered so there are no voids.',
        points: ['Corner units alternated course by course', 'Each stone back-buttered', 'Joints raked and brushed'],
        photos: [jpg('46', 'Stone veneer laid around a column base, corner units alternated')],
      },
      {
        name: 'Pour and cap the steps',
        duration: 'Weeks 4 to 5',
        body: 'Steps were poured into site-built forms, pinned to the foundation with rebar so they cannot settle away. Dark stone treads were set on top with a slight fall forward to shed water.',
        points: ['Doweled to the foundation', 'Treads set with forward fall', 'Thermal finish for grip in winter'],
        photos: [jpg('52', 'Dark stone treads capping the poured concrete steps')],
      },
    ],
    outcome: 'The porch now reads as part of the house rather than an addition, and the steps have not moved since they were set.',
    outcomePhoto: jpg('07', 'Stone-faced columns and porch wall with dark stone treads over the steps'),
  },
  {
    slug: 'oak-trestle-table',
    title: 'White oak trestle table',
    place: 'Thornbury',
    year: '2024',
    duration: '20 months, start to finish',
    trades: ['Outdoor tables'],
    summary: 'A 2.4 m dining table for ten, made from local white oak with pegged joinery and no metal fixings, built to stay outdoors year round.',
    brief:
      'The owners wanted a table that would live on their flagstone patio all year, seat ten, and still be in the family in fifty years.',
    challenge:
      'Most outdoor tables fail at their screws and their finish. Oak moves a lot with the seasons, so the table had to be built to move without splitting or loosening.',
    cover: png('table-finished', 'Solid white oak trestle dining table on a granite flagstone patio'),
    specs: [
      { label: 'Top', value: '2.4 m × 1.0 m' },
      { label: 'Thickness', value: '64 mm' },
      { label: 'Seats', value: '8 to 10' },
      { label: 'Timber', value: 'Local white oak, air-dried' },
      { label: 'Joinery', value: 'Drawbored mortise and tenon' },
      { label: 'Finish', value: 'Penetrating oil, three coats' },
    ],
    phases: [
      {
        name: 'Mill and dry',
        duration: '18 months',
        body: 'Boards were milled from one log, kept in sequence, stickered and air-dried for eighteen months. The top only came into the shop once it read under 12% moisture.',
        points: ['One log, sequenced boards', 'Air-dried, not kiln-rushed', 'Moisture checked before cutting'],
        photos: [png('table-raw', 'Rough-sawn white oak slabs stickered and air drying')],
      },
      {
        name: 'Cut the joinery',
        duration: '4 weeks',
        body: 'The trestle base is mortise and tenon, cut by hand and drawbored with oak pegs. There is no metal to rust, and the pegs pull each joint tighter over time.',
        points: ['Hand-cut mortise and tenon', 'Offset oak pegs', 'Top fixed on buttons so it can move'],
        photos: [png('table-joinery', 'Hand-cut mortise and tenon joint in a heavy oak leg')],
      },
      {
        name: 'Plane, oil and deliver',
        duration: '2 weeks',
        body: 'The top was hand-planed and finished in penetrating oil that soaks in rather than sitting on top. On delivery the feet were scribed to the patio so the table sits flat on uneven stone.',
        points: ['Three coats of penetrating oil', 'Feet scribed to the flagstone', 'Spring re-oil included in the care plan'],
        photos: [png('table-finish', 'Penetrating oil being rubbed into the planed oak top')],
      },
    ],
    outcome: 'Two winters outside with no checks in the top and no movement at the joints. It gets a rag of oil every spring.',
    outcomePhoto: png('table-finished', 'Finished oak trestle table set level on a flagstone patio'),
  },
  {
    slug: 'patio-restoration',
    title: 'Flagstone patio restoration',
    place: 'Georgian Bay',
    year: '2025',
    duration: '6 days',
    trades: ['Natural stone', 'Property care'],
    summary: 'A twenty-year-old 64 m² flagstone patio brought back without replacing the stone: joints raked, lifted pieces reset and the field swept tight.',
    brief:
      'A good stone patio that had been let go: weeds in every joint, several lifted stones and a slope that held water by the house. The owners asked whether it needed replacing. It did not.',
    challenge:
      'Pressure-washing a weedy patio blasts out the bedding and loosens the stone. The joints had to be cleared by hand first, and the lifted stones reset on new base without disturbing the rest.',
    cover: jpg('24', 'Restored flagstone patio, the irregular stones swept tight and edged by a stacked stone wall'),
    specs: [
      { label: 'Area', value: '64 m²' },
      { label: 'Stones reset', value: '23' },
      { label: 'Joints', value: 'Raked, refilled with stone chip' },
      { label: 'Washing', value: 'Low pressure, after raking' },
      { label: 'Ongoing', value: 'Spring and fall visits' },
    ],
    phases: [
      {
        name: 'Rake every joint',
        duration: 'Days 1 to 2',
        body: 'Every joint was cleared of roots and soil by hand before any water touched the stone. This is what keeps the bedding intact under the field.',
        points: ['Roots pulled, not cut', 'Soil cleared to the bedding', 'Debris bagged and removed'],
        photos: [jpg('40', 'Weeds and debris being pulled from the patio joints before washing')],
      },
      {
        name: 'Reset lifted stone',
        duration: 'Days 3 to 4',
        body: 'Twenty-three stones were lifted, their base dug out and replaced with fresh screenings, then reset to the fall. Nothing was shimmed with sand.',
        points: ['New screenings under each stone', 'Fall corrected at the house', 'Each reset stone checked with a level'],
        photos: [jpg('39', 'Patio part way through washing, with reset stones in place')],
      },
      {
        name: 'Wash and sweep',
        duration: 'Days 5 to 6',
        body: 'A low-pressure wash took the surface back to clean stone, then the joints were swept full and wetted down to settle. The patio is now on a spring and fall care visit.',
        points: ['Low-pressure wash only', 'Joints swept full twice', 'Added to the property care plan'],
        photos: [jpg('24', 'Flagstone patio washed clean and swept tight')],
      },
    ],
    outcome: 'The patio looks close to new for a fraction of a rebuild, and the water by the house now drains away.',
    outcomePhoto: jpg('24', 'Restored flagstone patio edged by a stacked stone wall'),
  },
]

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug)
}
