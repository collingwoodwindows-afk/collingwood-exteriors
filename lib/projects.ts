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
    trades: ['Natural stone'],
    summary: 'A 14 m hand-cut granite approach from the drive to a covered timber entry, built on a drained base so it stays flat through the freeze.',
    brief:
      'The owners had a new timber-frame home and a gravel path that turned to mud every spring. They wanted an entry that looked like it had always been there: natural granite, no saw-cut edges, and no step up from the drive.',
    challenge:
      'The site sits on clay with roof runoff falling straight onto the path line. A patio laid on sand here would have heaved within two winters, so the base and the water had to be solved before any stone was chosen.',
    cover: { src: '/work/entry-cover.webp', alt: 'Flagstone and gravel at the entrance beneath a timber canopy' },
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
        photos: [{ src: '/work/entry-layout.webp', alt: 'Granite pieces arranged around the covered entry before fitting' }],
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
        photos: [{ src: '/work/entry-laying.webp', alt: 'Granite pieces of different sizes arranged beside the timber porch posts before fitting' }],
      },
      {
        name: 'Hand-cut laying',
        duration: 'Days 9 to 18',
        body: 'Each stone was scribed to the one beside it and chiselled to fit. It is the slowest part of the job and the reason the joints stay tight across the whole field.',
        points: ['No saw-cut straight edges', 'Joints held under 15 mm', 'Each stone set and checked with a level'],
        photos: [
          { src: '/work/entry-laying.webp', alt: 'Flagstone pieces laid out around the posts during installation' },
          { src: '/work/entry-joints.webp', alt: 'Close view of the fitted stone and gravel border' },
        ],
      },
      {
        name: 'Edging and finish',
        duration: 'Days 19 to 20',
        body: 'A perforated pipe was bedded in clear stone along the runoff side and capped with washed river stone. Joints were swept full of stone chip, and we came back after the first freeze to check every edge.',
        points: ['100 mm perforated pipe to daylight', 'River stone border over the pipe', 'Post-freeze inspection included'],
        photos: [{ src: '/work/entry-border.webp', alt: 'Finished stone edge beside the gravel border' }, { src: '/work/entry-finish-detail.webp', alt: 'Close detail of the gravel and fitted granite on the finished walk' }],
      },
    ],
    outcome:
      'The entry has been through a full Georgian Bay winter with no movement and no standing water at the door. Runoff now ends up in the border, not under the stone.',
    outcomePhoto: { src: '/work/entry-outcome.webp', alt: 'Granite entry viewed from the lawn in front of the timber canopy' },
  },
  {
    "slug": "lakeside-deck",
    "title": "Custom timber deck and privacy screen",
    "place": "Southern Georgian Bay",
    "year": "",
    "duration": "",
    "trades": [
      "Custom decks",
      "Timber structures"
    ],
    "summary": "Broad timber steps and built-in seating make a compact deck feel like a room outdoors.",
    "brief": "Connect the house to the patio with enough space to sit and gather.",
    "challenge": "The deck, steps, seating and screening share a compact footprint. The edges and transitions do most of the work.",
    "cover": {
      "src": "/work/deck-finished-wide.webp",
      "alt": "Finished timber deck with broad steps, seating and privacy screen"
    },
    "specs": [
      {
        "label": "Details",
        "value": "Wide steps, privacy screen and built-in seating"
      }
    ],
    "phases": [
      {
        "name": "Set the perimeter",
        "duration": "",
        "body": "Follow the deck edge where it passes the existing wall. This junction shows where the new surface meets the house.",
        "points": [],
        "photos": [
          {
            "src": "/work/deck-trim.webp",
            "alt": "Timber boards meeting the wall at the edge of the deck"
          }
        ]
      },
      {
        "name": "Connect the patio",
        "duration": "",
        "body": "The broad timber steps carry the deck out to the patio and make the entry usable across the width.",
        "points": [],
        "photos": [
          {
            "src": "/work/deck-wide-steps.webp",
            "alt": "Wide timber steps meeting the existing patio"
          }
        ]
      },
      {
        "name": "Build the screen",
        "duration": "",
        "body": "The dark privacy screen defines the outside edge of the seating area.",
        "points": [],
        "photos": [
          {
            "src": "/work/deck-screen-outer.webp",
            "alt": "Dark privacy screening and timber framing viewed from outside"
          }
        ]
      },
      {
        "name": "Fit the seating",
        "duration": "",
        "body": "The timber seat and surrounding screens give the terrace a place to gather.",
        "points": [],
        "photos": [
          {
            "src": "/work/deck-seating.webp",
            "alt": "Built-in timber seating beside the dark screen"
          }
        ]
      }
    ],
    "outcome": "The finished deck opens over broad steps to the patio, with a screened corner for seating.",
    "outcomePhoto": {
      "src": "/work/deck-finished-wide.webp",
      "alt": "Finished timber deck with broad steps, seating and privacy screen"
    }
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
    "slug": "oak-trestle-table",
    "title": "The Blue Mountains Harvest Table",
    "place": "The Blue Mountains",
    "year": "2026",
    "duration": "",
    "trades": [
      "Custom outdoor tables",
      "Furniture restoration"
    ],
    "summary": "An outdoor farmhouse table saved from the firewood pile, with its original timber and hand-cut joinery still visible under the new whitewash.",
    "brief": "The table was set aside during a granite walk and herringbone patio build. With the homeowner’s go-ahead, the crew brought it back to the shop to see what could be saved.",
    "challenge": "It was headed back outside into full sun and rain. The team had to rebuild the structure and protect the timber while keeping the worn edges, nail holes and grey undertones that made it worth saving.",
    "cover": {
      "src": "/work/harvest-journal-26.webp",
      "alt": "Finished whitewashed harvest table with pale top and restored trestle base"
    },
    "specs": [
      {
        "label": "Original construction",
        "value": "Through mortise-and-tenon base with square-cut nails in the top"
      },
      {
        "label": "Repairs",
        "value": "Reinforced frame and marine epoxy fills"
      },
      {
        "label": "Finish",
        "value": "Hand-worked whitewash with seven coats of satin marine clear coat"
      },
      {
        "label": "Exterior details",
        "value": "Spaced top boards and recessed rubber feet"
      }
    ],
    "phases": [
      {
        "name": "Rescue and assess",
        "duration": "",
        "body": "The table had been moved aside while the new patio went in. Pieces came loose every time it was moved, but once it was in the shop, the timber proved sound. The trouble was in its joints, weathered top and old coating.",
        "points": [],
        "photos": [
          {
            "src": "/work/harvest-journal-1.webp",
            "alt": "Original table set aside in the woods"
          },
          {
            "src": "/work/harvest-journal-2.webp",
            "alt": "Weathered tabletop on supports during assessment"
          }
        ]
      },
      {
        "name": "Take the base apart",
        "duration": "",
        "body": "Square-cut nails in the top and hand-cut through mortise-and-tenon joints in the base gave clues to the table’s age. Heat released the old glue in three legs. The fourth had been repaired with newer glue and needed a careful cut to free it.",
        "points": [],
        "photos": [
          {
            "src": "/work/harvest-journal-3.webp",
            "alt": "Timber board and exposed fasteners during disassembly"
          },
          {
            "src": "/work/harvest-journal-8.webp",
            "alt": "Original mortise area exposed on a table leg"
          },
          {
            "src": "/work/harvest-journal-9.webp",
            "alt": "Framing square beside the original table joint"
          }
        ]
      },
      {
        "name": "Square and reinforce the frame",
        "duration": "",
        "body": "The original joints were cleaned, glued and wedged square. Structural fasteners reinforce the frame from underneath so the joinery and old timber remain the details you see in use.",
        "points": [],
        "photos": [
          {
            "src": "/work/harvest-journal-5.webp",
            "alt": "Clamped table frame during reassembly"
          },
          {
            "src": "/work/harvest-journal-10.webp",
            "alt": "Close view of a frame joint during repair"
          },
          {
            "src": "/work/harvest-journal-13.webp",
            "alt": "Reassembled corner of the table frame"
          }
        ]
      },
      {
        "name": "Repair cracks and nail holes",
        "duration": "",
        "body": "The crew glued sound splits and used marine epoxy for the remaining voids. Dark pigment blended the larger repairs into the weathered boards. Clear epoxy kept old nail holes visible while sealing them.",
        "points": [],
        "photos": [
          {
            "src": "/work/harvest-journal-17.webp",
            "alt": "Weathered boards with filled splits along the surface"
          },
          {
            "src": "/work/harvest-journal-18.webp",
            "alt": "Close view of dark repair areas on the old boards"
          },
          {
            "src": "/work/harvest-journal-19.webp",
            "alt": "Epoxy materials laid out in the workshop"
          }
        ]
      },
      {
        "name": "Flatten the top by hand",
        "duration": "",
        "body": "The boards had cupped in the sun. A planer would have erased too much character, so the crew used belt and finish sanders, working from 60 to 320 grit. The two boards with the original square pins were moved to the outside edges where they would be visible.",
        "points": [],
        "photos": [
          {
            "src": "/work/harvest-journal-15.webp",
            "alt": "Long board laid out for sanding"
          },
          {
            "src": "/work/harvest-journal-16.webp",
            "alt": "Sander beside a board being flattened"
          },
          {
            "src": "/work/harvest-journal-22.webp",
            "alt": "Prepared tabletop boards laid out together"
          }
        ]
      },
      {
        "name": "Build the whitewash in layers",
        "duration": "",
        "body": "Grey undertones were set first. Dylan then tested whites and rubbed the chosen blend into each board. She sanded back selected areas and repeated the process so the finish kept its depth and the old wood showed through.",
        "points": [],
        "photos": [
          {
            "src": "/work/harvest-journal-27.webp",
            "alt": "Whitewashed surface showing the grain and old timber marks"
          },
          {
            "src": "/work/harvest-journal-28.webp",
            "alt": "Pale finish across multiple tabletop boards"
          }
        ]
      },
      {
        "name": "Seal, refit and protect the feet",
        "duration": "",
        "body": "Seven coats of satin marine clear coat went on before final fitting. The top went back together with small spaces between the boards so rain can pass through. Recessed rubber feet lift the ends of the legs clear of standing water.",
        "points": [],
        "photos": [
          {
            "src": "/work/harvest-journal-25.webp",
            "alt": "Restored table corner with whitewashed top and leg"
          },
          {
            "src": "/work/harvest-journal-30.webp",
            "alt": "Underside of the table showing the fitted supports"
          }
        ]
      }
    ],
    "outcome": "The finished table retains the old timber’s colour and wear. The whitewash follows the grain, and the rebuilt base is ready for its place on the patio again.",
    "outcomePhoto": {
      "src": "/work/harvest-journal-26.webp",
      "alt": "Finished whitewashed harvest table with pale top and restored trestle base"
    }
  },
  {
    "slug": "patio-restoration",
    "title": "Herringbone patio",
    "place": "Southern Georgian Bay",
    "year": "",
    "duration": "",
    "trades": [
      "Custom stonework"
    ],
    "summary": "A herringbone field with a defined edge extends the living space outside the house.",
    "brief": "Shape a paved terrace alongside the rear doors and carry the pattern across the full surface.",
    "challenge": "The diagonal pattern has to land cleanly at the house, around the lawn edge and along the border.",
    "cover": {
      "src": "/work/patio-complete.webp",
      "alt": "Finished herringbone patio beside a dark exterior"
    },
    "specs": [
      {
        "label": "Pattern",
        "value": "Herringbone"
      },
      {
        "label": "Edges",
        "value": "Defined perimeter bordering the lawn and house"
      }
    ],
    "phases": [
      {
        "name": "Prepare the field",
        "duration": "",
        "body": "The work begins with an open base and enough room to establish the starting lines.",
        "points": [],
        "photos": [
          {
            "src": "/work/patio-base.webp",
            "alt": "Prepared patio base with the first rows of pavers"
          }
        ]
      },
      {
        "name": "Lay the pattern",
        "duration": "",
        "body": "The arrangement of the early rows determines where the diagonal joints meet the perimeter.",
        "points": [],
        "photos": [
          {
            "src": "/work/patio-field.webp",
            "alt": "Herringbone paving field with the border taking shape"
          }
        ]
      },
      {
        "name": "Fit the border",
        "duration": "",
        "body": "The perimeter finishes the pattern and defines the change from stone to lawn.",
        "points": [],
        "photos": [
          {
            "src": "/work/patio-edge.webp",
            "alt": "Broad view of the herringbone field and its edge"
          }
        ]
      }
    ],
    "outcome": "The finished patio reads as one continuous field from the rear doors to the garden edge.",
    "outcomePhoto": {
      "src": "/work/patio-complete.webp",
      "alt": "Finished herringbone patio beside a dark exterior"
    }
  },
]

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug)
}
