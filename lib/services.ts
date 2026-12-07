import type { Photo } from './projects'

export type Service = {
  slug: string
  name: string
  line: string
  points: string[]
  img: Photo
  statement: string
  intro: string
  scope: string[]
  method: { title: string; body: string }[]
  gallery: Photo[]
  specs: { label: string; value: string }[]
  related: string[]
  faq: { q: string; a: string }[]
}

export const services: Service[] = [
  {
    slug: 'natural-stone',
    name: 'Natural stone',
    line: 'Flagstone patios, walks, steps and stone-clad porches, every joint hand-cut.',
    points: ['Muskoka granite and Ontario limestone', '200 mm compacted base, 2% fall', 'Joints held under 15 mm'],
    img: { src: '/work/entry-cover.webp', alt: 'Fitted natural stone outside a covered timber entry' },
    statement: 'Stone that is still flat after the twentieth freeze.',
    intro:
      'Most stone failures happen underground. We excavate below the frost-active layer, build a compacted granular base in lifts, set a fall away from the house, then hand-fit every piece so the joints stay tight and the surface sheds water.',
    scope: ['Flagstone patios and terraces', 'Front walks and entry courts', 'Natural stone steps and landings', 'Stone-clad porches and columns', 'Dry-laid and mortared walls', 'Patio restoration and re-setting'],
    method: [
      { title: 'Excavate and grade', body: 'We dig to native soil, typically 300 mm or more, and set a 2% fall so water runs off the stone, not under it.' },
      { title: 'Build the base', body: 'Granular A laid in 50 mm lifts and plate-compacted to 98%, with a high-performance bedding layer on top.' },
      { title: 'Cut and fit', body: 'Every piece is scribed and hand-cut to its neighbours. Joints are kept under 15 mm and consistent across the field.' },
      { title: 'Joint and seal', body: 'Polymeric or mortared joints depending on the stone, then a final wash and a walkthrough with you.' },
    ],
    gallery: [
      { src: '/work/20.jpg', alt: 'Granite flagstone walkway leading to a covered timber entry' },
      { src: '/work/01.jpg', alt: 'Front porch with stone-clad columns and dark stone caps' },
      { src: '/work/24.jpg', alt: 'Restored flagstone patio edged by a stacked stone wall' },
    ],
    specs: [
      { label: 'Stone', value: 'Muskoka granite, Ontario limestone, Algonquin flagstone' },
      { label: 'Base depth', value: '200 to 300 mm compacted Granular A' },
      { label: 'Fall', value: '2% minimum away from the foundation' },
      { label: 'Joints', value: 'Under 15 mm, polymeric or mortared' },
    ],
    related: ['granite-entry-court', 'patio-restoration', 'stone-porch'],
    faq: [
      { q: 'Can you re-use the stone from my old patio?', a: 'Often, yes. Good flagstone outlives the base under it. We lift it, rebuild the base properly and re-set the same stone.' },
      { q: 'When is the season for stonework?', a: 'From the end of April to late November. We book site visits all winter so your build is scheduled for the spring.' },
    ],
  },
  {
    slug: 'railings',
    name: 'Railings',
    line: 'Aluminum picket and glass-panel railings for front steps, porches, decks and stairs, measured on site and fitted to what they stand on.',
    points: ['Black aluminum picket', 'Glass panels in aluminum frames', 'Stair, porch and deck guards'],
    img: { src: '/work/railings/rail-picket-stone-steps.webp', alt: 'Black aluminum picket railings up stone-faced front steps to a pair of wooden doors' },
    statement: 'The finishing line on the front of the house.',
    intro:
      'A railing is the most-touched part of a step, porch or deck. We measure on site, set each post to the concrete, stone or framing below it and run stair sections to follow the rise of the steps.',
    scope: ['Front step and porch railings', 'Deck guards and stair rails', 'Aluminum picket railings', 'Glass-panel railings', 'Railings on new concrete or stone steps', 'Replacing tired wood or wrought-iron rails'],
    method: [
      { title: 'Measure on site', body: 'We measure every run, landing and stair, and look at what each post will mount to: concrete, stone or deck framing.' },
      { title: 'Choose the style', body: 'Picket or glass, and where the two meet. Glass keeps a view open; picket suits front steps and brick, stucco or stone.' },
      { title: 'Set the posts', body: 'Posts are anchored to the steps, slab or framing, plumb and in line, so the rail reads straight from the street.' },
      { title: 'Fit and walk it', body: 'Stair sections follow the rise, gates and returns are fitted, and we walk the finished rail with you, checking every connection.' },
    ],
    gallery: [
      { src: '/work/railings/rail-picket-stone-steps.webp', alt: 'Black aluminum picket railings up stone-faced front steps to a pair of wooden doors' },
      { src: '/work/railings/rail-glass-terrace-view.webp', alt: 'Glass-panel railing in black aluminum posts along a stone terrace looking out to the water' },
      { src: '/work/railings/rail-deck-stair.webp', alt: 'New deck with glass-panel guards and a black aluminum picket stair rail' },
      { src: '/work/railings/rail-picket-front-steps.webp', alt: 'Black aluminum picket railings on new concrete front steps and an upper landing' },
      { src: '/work/railings/rail-glass-veranda.webp', alt: 'Glass-panel railing in black aluminum frames around a covered veranda' },
      { src: '/work/railings/rail-glass-deck-dusk.webp', alt: 'Glass-panel railing on a raised rear deck at dusk' },
      { src: '/work/railings/rail-picket-porch.webp', alt: 'Black aluminum picket railing on a concrete porch and steps' },
      { src: '/work/railings/rail-glass-porch.webp', alt: 'Glass-panel porch railing meeting a black aluminum picket stair rail' },
    ],
    specs: [
      { label: 'Styles', value: 'Aluminum picket, glass panel' },
      { label: 'Finish', value: 'Black, powder-coated aluminum' },
      { label: 'Mounts to', value: 'Concrete, stone or deck framing' },
      { label: 'Where', value: 'Steps, porches, decks and stairs' },
    ],
    related: [],
    faq: [
      { q: 'Can you add a railing to existing steps?', a: 'Yes. We look at the steps on the site visit and mount the posts to suit the concrete or stone that is there.' },
      { q: 'Picket or glass?', a: 'Glass keeps the view open from a deck or porch. Picket suits front steps and stairs. Many jobs use both, glass on the landing and picket down the stairs.' },
    ],
  },
  {
    slug: 'landscape-lighting',
    name: 'Landscape lighting',
    line: 'Architectural outdoor lighting for paths, stairs and stonework, with premium fixtures from our specialist supplier.',
    points: ['Solid brass, warm 2700K', 'Wiring buried and mapped', 'Astronomical timers, app control'],
    img: { src: '/work/lighting-path.png', alt: 'Flagstone garden path lit at night by brass path lights' },
    statement: 'Lighting that makes the property yours after dark.',
    intro:
      'We design lighting with the stone, not after it. Wire runs go in before the base is built, fixtures are solid brass that weathers rather than corrodes, and every lamp is aimed at night once the job is done.',
    scope: ['Path and step lights', 'Tree uplighting and moonlighting', 'Wall and cap washing', 'Deck and stair lights', 'Water and dock lighting', 'Smart timers and zoning'],
    method: [
      { title: 'Night design', body: 'We walk the property after dark with test fixtures to decide what gets lit and what stays dark.' },
      { title: 'Rough-in', body: 'Direct-burial cable is laid in conduit before stone and decking go down, and every run is mapped.' },
      { title: 'Install', body: 'Fixtures are set, transformers mounted and zones wired to an astronomical timer.' },
      { title: 'Aim and adjust', body: 'A final night visit to aim every fixture and set the scenes with you.' },
    ],
    gallery: [
      { src: '/work/lighting-path.png', alt: 'Flagstone path lit by brass path lights' },
      { src: '/work/lighting-fixture.png', alt: 'Solid brass landscape light fixture' },
      { src: '/work/hero-dusk.png', alt: 'Waterfront home and patio lit at dusk' },
    ],
    specs: [
      { label: 'Fixtures', value: 'Solid cast brass' },
      { label: 'Colour', value: '2700K warm white, 90+ CRI' },
      { label: 'System', value: '12 V low-voltage, multi-tap transformers' },
      { label: 'Control', value: 'Astronomical timer and app' },
    ],
    related: ['granite-entry-court', 'lakeside-deck'],
    faq: [
      { q: 'Can you light an existing yard?', a: 'Yes. We cut cable in with minimal disturbance and route it under existing stone joints where we can.' },
      { q: 'What does it cost to run?', a: 'A typical LED system uses less power than a single old incandescent bulb.' },
    ],
  },
  {
    slug: 'outdoor-tables',
    name: 'Outdoor tables',
    line: 'Handcrafted harvest tables, benches and outdoor dining pieces sized to your space.',
    points: ['Timber and finish selected for the setting', 'Custom sizing', 'Refinishing and restoration'],
    img: { src: '/work/harvest-journal-26.webp', alt: 'Restored whitewashed table in the workshop' },
    statement: 'A table built the same way as the pavilion over it.',
    intro:
      'Our tables are built in the shop from air-dried local white oak, joined with drawbored mortise and tenons and pegged so they can move with the seasons without loosening. They are sized to your patio and the people who sit at it.',
    scope: ['Trestle dining tables', 'Matching benches', 'Harvest and live-edge tops', 'Side and serving tables', 'Built-in seating', 'Refinishing and repair'],
    method: [
      { title: 'Select', body: 'Review dimensions and choose timber for the setting and intended use.' },
      { title: 'Join', body: 'Fit the frame and review the top, edges and seating clearances.' },
      { title: 'Finish', body: 'Choose an outdoor finish and discuss how to maintain it.' },
      { title: 'Deliver', body: 'We deliver, level and set the table on your patio.' },
    ],
    gallery: [
      { src: '/work/harvest-raw.webp', alt: 'Rough sawn white oak boards in the shop' },
      { src: '/work/harvest-joinery.webp', alt: 'Drawbored mortise and tenon joint in white oak' },
      { src: '/work/harvest-finish.webp', alt: 'Oil finish being applied to a white oak table top' },
    ],
    specs: [
      { label: 'Timber', value: 'Air-dried Ontario white oak' },
      { label: 'Joinery', value: 'Drawbored mortise and tenon, oak pegs' },
      { label: 'Finish', value: 'Penetrating hardwax oil' },
      { label: 'Sizes', value: '6 to 12 ft, built to order' },
    ],
    related: ['oak-trestle-table'],
    faq: [
      { q: 'Can the table stay out all winter?', a: 'Yes. White oak is naturally rot-resistant. We recommend lifting it off the stone onto blocks so the feet can dry.' },
      { q: 'How long does a table take?', a: 'Six to eight weeks from deposit, depending on the season.' },
    ],
  },
  {
    slug: 'timber-structures',
    name: 'Timber structures',
    line: 'Timber-frame pavilions, pergolas and cedar decks, pegged and joined like the tables.',
    points: ['Douglas fir and white oak frames', 'Engineered footings below frost', 'Standing seam or cedar roofs'],
    img: { src: '/work/timber-pavilion.png', alt: 'Timber-frame pavilion with pegged joinery on a flagstone patio' },
    statement: 'Timber frames joined like furniture, footed like a house.',
    intro:
      'Pavilions and pergolas are built with traditional timber-frame joinery and engineered footings below the frost line. Roofs are standing-seam steel or cedar shake, and posts land on stone so the timber never sits in water.',
    scope: ['Timber-frame pavilions', 'Pergolas and arbours', 'Covered outdoor kitchens', 'Entry porticos', 'Boathouse and dock structures', 'Engineered permit drawings'],
    method: [
      { title: 'Engineer', body: 'Stamped drawings for snow and wind loads, and permits handled with the township.' },
      { title: 'Footings', body: 'Concrete piers or helical piles taken below the 1.2 m frost line.' },
      { title: 'Cut the frame', body: 'Timbers are cut and test-fitted in the shop, then raised on site in a day or two.' },
      { title: 'Roof and finish', body: 'Standing seam or cedar roofing, with lighting and fans roughed in during the build.' },
    ],
    gallery: [
      { src: '/work/timber-pavilion.png', alt: 'Timber-frame pavilion with pegged joinery' },
      { src: '/work/20.jpg', alt: 'Covered timber entry with a granite walkway' },
    ],
    specs: [
      { label: 'Timber', value: 'Douglas fir or white oak' },
      { label: 'Joinery', value: 'Pegged mortise and tenon' },
      { label: 'Footings', value: 'Below 1.2 m frost line' },
      { label: 'Roofing', value: 'Standing seam steel or cedar shake' },
    ],
    related: ['granite-entry-court', 'oak-trestle-table'],
    faq: [
      { q: 'Do I need a permit?', a: 'Most roofed structures over 10 m² do. We prepare the drawings and manage the application.' },
      { q: 'Can a pavilion handle Blue Mountains snow loads?', a: 'Yes. Every frame is engineered for the snow load of its specific site.' },
    ],
  },
  {
    slug: 'fire-features',
    name: 'Fire features',
    line: 'Built-in stone fire pits, hearths and seat walls, sized to the people who gather there.',
    points: ['Wood or natural gas', 'Cut-stone caps, firebrick lined', 'Seat walls at 450 mm'],
    img: { src: '/work/fire-feature.png', alt: 'Limestone fire pit set into a flagstone patio with a stone seat wall' },
    statement: 'The place everyone ends up at the end of the night.',
    intro:
      'We build fire pits and hearths into the stonework so they read as part of the property, not something dropped on top. Firebrick-lined, capped in cut stone and sized so the seat walls sit at the right distance from the heat.',
    scope: ['Wood-burning fire pits', 'Natural gas and propane fire tables', 'Outdoor hearths and fireplaces', 'Seat walls and benches', 'Wood storage niches', 'Gas line coordination'],
    method: [
      { title: 'Place it', body: 'We check prevailing wind, setbacks and sightlines from the house before choosing the spot.' },
      { title: 'Foundation', body: 'Prepare the foundation for the selected materials, site conditions and installation requirements.' },
      { title: 'Build', body: 'Stone shell, firebrick liner, cut-stone cap. Gas burners installed by a licensed fitter.' },
      { title: 'Seat and light', body: 'Seat walls at 450 mm, with lighting tucked under the caps.' },
    ],
    gallery: [
      { src: '/work/fire-feature.png', alt: 'Limestone fire pit set into a flagstone patio' },
      { src: '/work/hero-dusk.png', alt: 'Patio with fire pit at dusk overlooking the bay' },
    ],
    specs: [
      { label: 'Fuel', value: 'Wood, natural gas or propane' },
      { label: 'Liner', value: 'Refractory firebrick' },
      { label: 'Caps', value: 'Cut limestone or granite' },
      { label: 'Seat height', value: '450 mm' },
    ],
    related: ['patio-restoration', 'lakeside-deck'],
    faq: [
      { q: 'Are wood fires allowed in my town?', a: 'Most local bylaws allow recreational fires with conditions. We check yours on the site visit.' },
      { q: 'Can you convert a wood pit to gas?', a: 'Usually, if there is a route for the gas line. We coordinate with a licensed fitter.' },
    ],
  },
  {
    slug: 'custom-decks',
    name: 'Custom decks',
    line: 'Custom decks and terraces with stairs, screens and seating worked into the layout.',
    points: ['Ipe, white oak or thermally modified ash', 'Helical piles, no digging near the water', 'Lighting and railings built into the frame'],
    img: { src: '/work/deck-finished-wide.webp', alt: 'Finished timber deck with wide steps and a privacy screen' },
    statement: 'Decks drawn to the floor of the house, not the lumberyard.',
    intro:
      'Decks are engineered on helical piles so we never dig near the shoreline, framed with hidden fasteners and built with lighting and railings in the frame from day one. The result reads as an extension of the house.',
    scope: ['Hardwood decks and terraces', 'Multi-level and wraparound decks', 'Screened porches', 'Integrated stairs to stone', 'Privacy screens and built-in seating'],
    method: [
      { title: 'Design', body: 'Levels drawn to the interior floor height, sightlines and the path down to the yard.' },
      { title: 'Piles', body: 'Choose a footing system for the ground conditions, span and site access.' },
      { title: 'Frame', body: 'Pressure-treated or steel framing, blocked for rails and pre-wired for lighting.' },
      { title: 'Deck and finish', body: 'Hardwood boards with hidden fasteners, end-sealed and oiled.' },
    ],
    gallery: [
      { src: '/work/deck-framing.png', alt: 'Deck framing on helical piles' },
      { src: '/work/deck-finished-wide.webp', alt: 'Finished two-level hardwood deck with cable railings' },
    ],
    specs: [
      { label: 'Decking', value: 'Ipe, white oak or thermally modified ash' },
      { label: 'Foundation', value: 'Engineered helical piles' },
      { label: 'Fasteners', value: 'Hidden stainless clips' },
      { label: 'Railings', value: 'Glass, cable or timber' },
    ],
    related: ['lakeside-deck'],
    faq: [
      { q: 'Why helical piles instead of concrete?', a: 'They go in without excavation, are load-tested on install and can be set right next to water or tree roots.' },
      { q: 'How long does hardwood last?', a: 'Ipe and thermally modified ash commonly last 30 years or more with an occasional oil.' },
    ],
  },
]

export function getService(slug: string) {
  return services.find((s) => s.slug === slug)
}
