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
    img: { src: '/work/24.jpg', alt: 'Irregular flagstone patio with tight joints edged by a stacked stone wall' },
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
      { label: 'Warranty', value: '5 years on settling and movement' },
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
    line: 'Glass, cable, forged steel and timber rails, cored into the stone and built to code.',
    points: ['Frameless glass to forged picket', '316 stainless hardware', 'Fabricated and installed in-house'],
    img: { src: '/work/rail-glass.png', alt: 'Frameless glass railing on a stone terrace above the water' },
    statement: 'Rails that keep the view and pass the inspection.',
    intro:
      'A railing is the most-touched part of any deck or terrace. We fabricate in-house, core posts directly into stone or bolt them through the frame, and use marine-grade hardware that holds up next to the bay.',
    scope: ['Frameless and post-mounted glass', 'Stainless cable rail', 'Forged steel picket rail', 'Timber rail with cedar or oak caps', 'Stair and handrails', 'Pool and guard enclosures'],
    method: [
      { title: 'Measure and draw', body: 'We template on site and draw the rail to the Ontario Building Code for height, spacing and load.' },
      { title: 'Fabricate', body: 'Posts, panels and caps are built in our shop so they fit the stone and the frame, not a catalogue.' },
      { title: 'Core and anchor', body: 'Posts are core-drilled into stone and set in non-shrink grout, or through-bolted into blocked framing.' },
      { title: 'Finish and test', body: 'Every section is load-checked, levelled and cleaned before we hand it over.' },
    ],
    gallery: [
      { src: '/work/rail-glass.png', alt: 'Frameless glass railing on a stone terrace' },
      { src: '/work/rail-cable.png', alt: 'Stainless cable railing on a hardwood deck' },
      { src: '/work/rail-steel.png', alt: 'Forged steel picket railing on stone steps' },
    ],
    specs: [
      { label: 'Glass', value: '12 mm tempered laminated' },
      { label: 'Hardware', value: '316 marine-grade stainless' },
      { label: 'Steel', value: 'Hot-dip galvanized, powder-coated' },
      { label: 'Guard height', value: '1070 mm where required' },
      { label: 'Warranty', value: '5 years on fabrication and install' },
    ],
    related: ['lakeside-deck', 'stone-porch'],
    faq: [
      { q: 'Will glass railings fog or streak?', a: 'Laminated glass with a hydrophobic coating sheds rain and needs a wipe a few times a season. It is included in the care plan.' },
      { q: 'Can you add a railing to existing stone steps?', a: 'Yes. We core into the existing stone and set the posts in grout, so there is no surface-mount plate to rust.' },
    ],
  },
  {
    slug: 'drainage',
    name: 'Drainage',
    line: 'French drains, grading, downspout runs and dry wells that move water off the property.',
    points: ['Clay-soil and escarpment sites', 'Perforated pipe in clear stone and fabric', 'Tested with a hose before backfill'],
    img: { src: '/work/drainage-trench.png', alt: 'French drain trench with perforated pipe bedded on clear stone beside a house' },
    statement: 'Wet basements and heaving stone start with water. So do we.',
    intro:
      'Southern Georgian Bay sits on heavy clay and escarpment runoff. We map where the water comes from and where it can legally go, then grade and pipe the property so every other trade we build on top stays put.',
    scope: ['French and curtain drains', 'Regrading and swales', 'Buried downspout runs', 'Dry wells and soakaway pits', 'Catch basins and channel drains', 'Foundation waterproofing tie-ins'],
    method: [
      { title: 'Walk it in the rain', body: 'Where possible we visit during or after a storm to see the water move, then shoot grades across the property.' },
      { title: 'Design the route', body: 'Pipe size, slope and outlet are drawn so water leaves the site to a legal discharge point.' },
      { title: 'Trench and bed', body: 'Filter fabric, 19 mm clear stone and perforated pipe at a 1% minimum slope.' },
      { title: 'Test before backfill', body: 'We run a hose through every line and watch it at the outlet before anything gets buried.' },
    ],
    gallery: [
      { src: '/work/drainage-trench.png', alt: 'French drain trench beside a house foundation' },
      { src: '/work/20.jpg', alt: 'Finished stone walkway built over a drained base' },
    ],
    specs: [
      { label: 'Pipe', value: '100 mm perforated, sock-wrapped' },
      { label: 'Aggregate', value: '19 mm clear stone' },
      { label: 'Fabric', value: 'Non-woven geotextile' },
      { label: 'Slope', value: '1% minimum to outlet' },
      { label: 'Warranty', value: '5 years on function' },
    ],
    related: ['granite-entry-court', 'patio-restoration'],
    faq: [
      { q: 'Do I need drainage if I am only redoing my patio?', a: 'If water is pooling or the old patio heaved, almost certainly. We check on the site visit and only recommend it when the property needs it.' },
      { q: 'Where does the water go?', a: 'To a dry well, a swale or a municipal outlet, depending on your lot and the town bylaws. Never onto a neighbour.' },
    ],
  },
  {
    slug: 'landscape-lighting',
    name: 'Landscape lighting',
    line: 'Low-voltage brass fixtures for paths, steps, trees and stone walls.',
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
      { label: 'Warranty', value: '10 years on fixtures, 5 on install' },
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
    line: 'Solid white oak trestle tables and benches, joined without a single screw.',
    points: ['Air-dried local white oak', 'Drawbored mortise and tenon', 'Oil finish you renew yourself'],
    img: { src: '/work/table-finished.png', alt: 'White oak trestle table on a flagstone patio' },
    statement: 'A table built the same way as the pavilion over it.',
    intro:
      'Our tables are built in the shop from air-dried local white oak, joined with drawbored mortise and tenons and pegged so they can move with the seasons without loosening. They are sized to your patio and the people who sit at it.',
    scope: ['Trestle dining tables', 'Matching benches', 'Harvest and live-edge tops', 'Side and serving tables', 'Built-in seating', 'Refinishing and repair'],
    method: [
      { title: 'Select', body: 'Boards are picked from local white oak, air-dried and checked for moisture before cutting.' },
      { title: 'Join', body: 'Mortise and tenon joints are cut by hand, drawbored and pegged. No screws, no metal.' },
      { title: 'Finish', body: 'Hand-planed and oiled with a penetrating finish you can renew yourself each spring.' },
      { title: 'Deliver', body: 'We deliver, level and set the table on your patio.' },
    ],
    gallery: [
      { src: '/work/table-raw.png', alt: 'Rough sawn white oak boards in the shop' },
      { src: '/work/table-joinery.png', alt: 'Drawbored mortise and tenon joint in white oak' },
      { src: '/work/table-finish.png', alt: 'Oil finish being applied to a white oak table top' },
    ],
    specs: [
      { label: 'Timber', value: 'Air-dried Ontario white oak' },
      { label: 'Joinery', value: 'Drawbored mortise and tenon, oak pegs' },
      { label: 'Finish', value: 'Penetrating hardwax oil' },
      { label: 'Sizes', value: '6 to 12 ft, built to order' },
      { label: 'Warranty', value: 'Lifetime on joinery' },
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
      { label: 'Warranty', value: '10 years on structure' },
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
      { title: 'Foundation', body: 'A drained, compacted base so the fire feature never heaves out of level.' },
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
      { label: 'Warranty', value: '5 years on stonework' },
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
    line: 'Hardwood decks, elevated terraces and boardwalks, engineered on helical piles and drawn to the floor of the house.',
    points: ['Ipe, white oak or thermally modified ash', 'Helical piles, no digging near the water', 'Lighting and railings built into the frame'],
    img: { src: '/work/deck-finished.png', alt: 'Two-level hardwood deck with cable railings stepping down to granite flagstone' },
    statement: 'Decks drawn to the floor of the house, not the lumberyard.',
    intro:
      'Decks are engineered on helical piles so we never dig near the shoreline, framed with hidden fasteners and built with lighting and railings in the frame from day one. The result reads as an extension of the house.',
    scope: ['Hardwood decks and terraces', 'Multi-level and wraparound decks', 'Boardwalks and docks', 'Screened porches', 'Integrated stairs to stone', 'Under-deck drainage'],
    method: [
      { title: 'Design', body: 'Levels drawn to the interior floor height, sightlines and the path down to the yard.' },
      { title: 'Piles', body: 'Helical piles installed to engineered torque, with no excavation near water or roots.' },
      { title: 'Frame', body: 'Pressure-treated or steel framing, blocked for rails and pre-wired for lighting.' },
      { title: 'Deck and finish', body: 'Hardwood boards with hidden fasteners, end-sealed and oiled.' },
    ],
    gallery: [
      { src: '/work/deck-framing.png', alt: 'Deck framing on helical piles' },
      { src: '/work/deck-finished.png', alt: 'Finished two-level hardwood deck with cable railings' },
    ],
    specs: [
      { label: 'Decking', value: 'Ipe, white oak or thermally modified ash' },
      { label: 'Foundation', value: 'Engineered helical piles' },
      { label: 'Fasteners', value: 'Hidden stainless clips' },
      { label: 'Railings', value: 'Glass, cable or timber' },
      { label: 'Warranty', value: '5 years on build' },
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
