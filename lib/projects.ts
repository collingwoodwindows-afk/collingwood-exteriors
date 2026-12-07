export type Photo = { src: string; alt: string }

export type Phase = {
  name: string
  duration: string
  /** One paragraph, or several for a longer journal chapter. */
  body: string | string[]
  points: string[]
  photos: Photo[]
  /** Optional heading shown above the points list. */
  pointsTitle?: string
  /** Optional pull quote shown after the chapter text. */
  quote?: string
  /** Optional portrait of the person credited in this chapter. */
  portrait?: Photo & { name: string; role: string }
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
  /** Optional author line shown under the summary. */
  byline?: string
  /** Optional extra photographs of the finished work. */
  gallery?: Photo[]
  /** Optional closing quote. */
  closing?: { text: string; by: string }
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
    "summary": "How we rebuilt an old fir farmhouse table to live in full sun and rain in the Blue Mountains, without sanding away a single year of its history.",
    "byline": "By Mike Cullen · November 30, 2026",
    "brief": "An old harvest table stood in the way of a granite walk and herringbone patio. Rather than cut it up for firewood, the homeowner trusted us to bring it back to life.",
    "challenge": "It was going straight back onto a patio with full sun and no cover from the rain, so a museum-style restoration was never an option. The structure had to be rebuilt and the timber sealed, while keeping the worn edges, nail holes and grey undertones that made it worth saving.",
    "cover": {
      "src": "/work/harvest-journal-26.webp",
      "alt": "The restored harvest table with its whitewashed top, in the workshop"
    },
    "specs": [
      {
        "label": "Joinery",
        "value": "Original hand-cut through mortise and tenon, reglued, wedged and reinforced with hidden GRK fasteners"
      },
      {
        "label": "Repairs",
        "value": "WEST SYSTEM 105 epoxy, 405 Filleting Blend with iron oxide, clear epoxy in nail holes, Titebond III"
      },
      {
        "label": "Top",
        "value": "Flattened by sanding only, 60 to 320 grit; no jointer or planer"
      },
      {
        "label": "Colour",
        "value": "Tea for tannin, then iron acetate, under a custom whitewash blend with porch paint"
      },
      {
        "label": "Topcoat",
        "value": "Water-based marine clear, satin, 7 coats, wet-rubbed at 2000 grit"
      },
      {
        "label": "Feet",
        "value": "Inset corrugated rubber, epoxied and fixed with stainless steel screws"
      }
    ],
    "phases": [
      {
        "name": "A table nobody planned to keep",
        "duration": "The rescue",
        "body": [
          "This past summer I was hired for landscaping work near Collingwood, my favourite area to work in. It reminds me of the place I grew up: rivers, fishing, hiking trails, and Blue Mountain in the landscape around every turn. Some of my happiest moments of the season were the drives to and from that job.",
          "The work was a front walkway in some of the finest granite flagstone I have ever laid, and a herringbone patio at the back of the house. Both demand exact layout and careful attention to detail.",
          "An old harvest table stood in the way. Every time we moved it, another piece came off. Once the client decided it wouldn’t go back on the new patio, we parked it in the trees. I asked if she wanted it cut up for firewood, or if I could try bringing it back to life. We never discussed the process. She simply trusted me to do it right."
        ],
        "points": [],
        "photos": [
          {
            "src": "/work/harvest-journal-1.webp",
            "alt": "Where it started: moved into the trees to make room for the new patio"
          }
        ]
      },
      {
        "name": "Older, and better made, than it looked",
        "duration": "The joinery",
        "body": [
          "Once the landscaping was finished I brought it home and took it apart to check for rot and weak joints. Structurally it needed a major repair, but there was no rot anywhere, and the character was incredible. The real enemies were surface growth and a coating someone had applied about ten years ago that was never meant for outdoors.",
          "Up close, the table was much older than it first appeared. The top boards were joined with square-headed nails cut at both ends, used where we would use dowels or biscuits today. The legs looked like old 4x4 beams, nothing fancy and not even the same size. But someone had taken the time to hand-cut through mortise and tenon joints to tie them into the aprons. Weather had pulled them out of square, but otherwise they were perfect.",
          "Given its age, I was betting the table had been assembled with hide glue, which softens with heat and lets a joint come apart without damage. It worked on three of the four legs. The fourth had been reglued at some point with modern yellow glue, so I sliced that joint apart with an oscillating saw and a very sharp, thin blade. Every joint was then cleaned, reglued, wedged, and clamped straight and square."
        ],
        "points": [],
        "photos": [
          {
            "src": "/work/harvest-journal-2.webp",
            "alt": "Back home, with the top boards already separating from the frame"
          },
          {
            "src": "/work/harvest-journal-13.webp",
            "alt": "A hand-cut through mortise and tenon, still tight after all these years"
          },
          {
            "src": "/work/harvest-journal-glue-up.webp",
            "alt": "Regluing the leg joints"
          },
          {
            "src": "/work/harvest-journal-clamps.webp",
            "alt": "Wedged and clamped while the glue sets"
          },
          {
            "src": "/work/harvest-journal-9.webp",
            "alt": "Checked for square before moving on"
          }
        ]
      },
      {
        "name": "Restoring for the weather, not the calendar",
        "duration": "Structure",
        "body": [
          "This table was going straight back onto a patio with full sun and no cover from the rain, so a museum-style restoration was never an option. I approached it the way I would a wooden boat: function first, while keeping the look true to its age.",
          "Glue alone would not hold those mortise and tenons through years of Ontario weather, so every joint was reinforced with GRK structural fasteners. People had already driven screws and nails into these legs over the years; this was simply a better, hidden version of the same idea.",
          "That meant going over every board on its own, closing cracks and sealing holes without taking away from its age. To do that, we turned to proven modern materials."
        ],
        "quote": "The rule was simple: anything you can see with the table standing on its legs stays as authentic as possible.",
        "points": [],
        "photos": [
          {
            "src": "/work/harvest-journal-10.webp",
            "alt": "GRK structural screws, driven where you only see them with the table upside down"
          },
          {
            "src": "/work/harvest-journal-fasten.webp",
            "alt": "Fastening from the hidden side"
          },
          {
            "src": "/work/harvest-journal-8.webp",
            "alt": "Old holes from past repairs, waiting to be sealed"
          },
          {
            "src": "/work/harvest-journal-frame.webp",
            "alt": "The frame back together, solid and square"
          }
        ]
      },
      {
        "name": "What makes a true farmhouse table",
        "duration": "Authenticity",
        "body": [
          "To me, a farmhouse table was a working table on a working farm. Maybe it held produce for sale in the fall, or sat the whole family around an outdoor feast. It was probably built from spare barn boards and looked after by the farmer for a lifetime: a quick sand and a fresh coat of paint every few years, whenever there was paint to spare, and nothing more.",
          "Those years leave grey undertones in the wood as the weather draws out the tannins. A run through the planer would have been easy, and it would have erased all of it. So we kept the marks on purpose."
        ],
        "pointsTitle": "What we kept on purpose",
        "points": [
          "Warped boards and weather checks, flattened by hand only where water would sit",
          "The original square nails, sealed with clear epoxy and left on show",
          "Mismatched, hand-joined legs: old beams that were never the same size",
          "Dents, scrapes and worn paint: a chip from moving it into the barn, a scrape from fixing the old lawnmower"
        ],
        "photos": [
          {
            "src": "/work/harvest-journal-old-finish.webp",
            "alt": "Before the finish: back together and still wearing its old dark coating"
          }
        ]
      },
      {
        "name": "Sealing every crack without hiding it",
        "duration": "Marine repairs",
        "body": [
          "For repairs we used WEST SYSTEM marine epoxy, which I know well from boat work. It is structural, it works as a filler, and it can be tinted. Cracks that could be pulled closed were reglued with Titebond III for water resistance. Everything else was filled with epoxy.",
          "For the larger gaps and checks I mixed 405 Filleting Blend with iron oxide pigment, so the fill reads as old, dark wood. The nail holes were different: I wanted them to stay visible, so they were filled with clear epoxy. The first few coats soak into the end grain, so it took several applications, but in the end we didn’t lose a single hole and every one is waterproof."
        ],
        "points": [],
        "photos": [
          {
            "src": "/work/harvest-journal-19.webp",
            "alt": "WEST SYSTEM 105, the same epoxy I trust on boats"
          },
          {
            "src": "/work/harvest-journal-17.webp",
            "alt": "Tinted filler going into the larger cracks"
          },
          {
            "src": "/work/harvest-journal-18.webp",
            "alt": "Once sanded back, the fill reads as aged wood"
          }
        ]
      },
      {
        "name": "Flattening the top by hand",
        "duration": "The top",
        "body": [
          "The top was a different challenge. Years of sun had cupped the boards, so water pooled in their centres. To keep them authentic, nothing went near a jointer or planer. A belt sander took down most of the cup, then the Festool worked each board from 60 up to 320 grit. We went through boxes of discs. Then came the same routine with the epoxy: bond and fill, sand, fill, sand, fill, adding pigment and shading as needed, and preserving every natural defect.",
          "The two best boards were the middle pair with the square nails. We moved them to the outside edges, where their character can be seen."
        ],
        "points": [],
        "photos": [
          {
            "src": "/work/harvest-journal-16.webp",
            "alt": "No jointer, no planer: the cupping came out with sanders"
          },
          {
            "src": "/work/harvest-journal-top-filling.webp",
            "alt": "Gluing and filling the checks"
          },
          {
            "src": "/work/harvest-journal-top-sanded.webp",
            "alt": "Sanded: the repairs blend into the fir"
          },
          {
            "src": "/work/harvest-journal-27.webp",
            "alt": "An original square nail, sealed and kept"
          }
        ]
      },
      {
        "name": "Perfecting the whitewash",
        "duration": "Grey, then white",
        "body": [
          "The client wanted a whitewash. There is a lot more to a good one than most people realize, and when it is done right you can see the difference. The base, made of old beams that had already seen plenty of weather, needed little more than a light sanding to bring out the dark lines in the stressed areas. The real work was building the colour underneath."
        ],
        "pointsTitle": "The method, step by step",
        "points": [
          "1. Brew the iron acetate: steel wool soaked in vinegar for a set time. Brew it too long or apply too much and the wood turns dark brown, so testing is critical.",
          "2. Add tannin with tea: oak is rich in tannins, but Douglas fir has very little. A strong brew of tea goes on first to give the stain something to react with.",
          "3. Let the grey come up: applied in the right order, the acetate reacts with the tannin and turns the wood a weathered grey. It is magical to watch.",
          "4. Mix the right white: store-bought whitewash was “the wrong colour of white.” A custom blend, with porch paint for adhesion and UV protection, matched the grey.",
          "5. Rub in, board by board, heavier in some areas and lighter in others, until it looked like a solid coat.",
          "6. Sand back and repeat: the Festool slowed to speed 3 to carve out the grain, then a whiter coat and more sanding, until it looked just right."
        ],
        "photos": [
          {
            "src": "/work/harvest-journal-brew.webp",
            "alt": "The brew, ready to test on the frame"
          },
          {
            "src": "/work/harvest-journal-grey-leg.webp",
            "alt": "The grey coming up through the grain on a leg"
          }
        ]
      },
      {
        "name": "An artist’s eye for white",
        "duration": "Dylan Cullen",
        "portrait": {
          "src": "/work/harvest-journal-dylan.webp",
          "alt": "Portrait of Dylan Cullen",
          "name": "Dylan Cullen",
          "role": "Fine arts graduate, University of Guelph"
        },
        "body": [
          "The whitewash belongs to my daughter, Dylan Cullen, a fine arts graduate of the University of Guelph. She brought a real understanding of colour palettes, tones and accents. Once she knew the scope, she researched the history and techniques of whitewash and quickly had a clear picture of how the finished table should look.",
          "We gave her complete trust, and she is a true pro. She is fascinating to watch, and the result is stunning. This was easily one of the most satisfying projects I have done with her."
        ],
        "points": [],
        "photos": [
          {
            "src": "/work/harvest-journal-dylan-sanding.webp",
            "alt": "Dylan carving the grain back out of the white with the Festool"
          },
          {
            "src": "/work/harvest-journal-dylan-leg.webp",
            "alt": "Every leg gets its own attention"
          },
          {
            "src": "/work/harvest-journal-22.webp",
            "alt": "The top looks solid white before sanding brings the grain back"
          },
          {
            "src": "/work/harvest-journal-base-finished.webp",
            "alt": "The finished base, with grain and grey undertones under the white"
          }
        ]
      },
      {
        "name": "Built to live outdoors",
        "duration": "The details",
        "body": [
          "The topcoat had to be waterproof, not merely water-resistant, and it had to get along with the stain and paint beneath it. Robinsons Hardware’s marine department set us up with a water-based clear coat with high UV protection, the same kind used on wooden boats. Flat isn’t made, so we special-ordered satin. Seven coats went on, followed by a wet rub with 2000-grit paper to knock down the shine.",
          "Fitting the top took some patience. The boards were quite warped, so I hand-planed the high spots to bring the top reasonably flat. Each board sits with a small gap to let rain drain through, and is fastened with pocket holes and GRK screws. A few new structural pieces went underneath, but every board can still move on its own with the seasons without cracking.",
          "One last touch. Outdoors, the bottoms of the legs would sit wet after every rain. I chiselled out each leg tip and inset a custom foot cut from a corrugated rubber mat, epoxied in to seal the end grain and reinforced with stainless steel screws. Because the feet are inset, they won’t break off when the table is moved. Water now runs freely underneath, and the profile is low enough that you hardly notice them."
        ],
        "points": [],
        "photos": [
          {
            "src": "/work/harvest-journal-topcoat.webp",
            "alt": "Seven coats of marine clear coat, rubbed down to satin"
          },
          {
            "src": "/work/harvest-journal-30.webp",
            "alt": "Underneath: new cleats, pocket holes and GRK screws"
          },
          {
            "src": "/work/harvest-journal-foot.webp",
            "alt": "A leg tip chiselled out for its rubber foot"
          }
        ]
      }
    ],
    "outcome": "Ready to go home to the Blue Mountains: whitewash over old Douglas fir, with every square nail, check and scrape still there to see.",
    "outcomePhoto": {
      "src": "/work/harvest-journal-26.webp",
      "alt": "Full view of the restored whitewashed harvest table"
    },
    "gallery": [
      {
        "src": "/work/harvest-journal-end-view.webp",
        "alt": "Whitewash over old Douglas fir"
      },
      {
        "src": "/work/harvest-journal-25.webp",
        "alt": "Hand-worked edges and a weathered leg"
      },
      {
        "src": "/work/harvest-journal-28.webp",
        "alt": "Drainage gaps between the boards"
      }
    ],
    "closing": {
      "text": "Pleasure in the job puts perfection in the work.",
      "by": "Aristotle"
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
