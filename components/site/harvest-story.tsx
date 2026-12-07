import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { ProjectPhoto as Image } from '@/components/site/project-photo'
import { Lightbox } from '@/components/site/lightbox'

/*
 * The Blue Mountains Harvest Table: the full restoration story, laid out as the
 * original blog, set in the site's own type and colour.
 */

// Width and height of each web rendition, so photos keep their natural shape.
const SIZES: Record<string, [number, number]> = {
  '1': [2560, 1928], '2': [1429, 1898], '13': [1928, 2560], 'glue-up': [1054, 1400],
  clamps: [1054, 1400], '9': [1928, 2560], '10': [1429, 1898], fasten: [1054, 1400],
  '8': [1928, 2560], frame: [1054, 1400], 'old-finish': [1054, 1400], '19': [1429, 1898],
  '17': [1429, 1898], '18': [1928, 2560], '16': [1928, 2560], 'top-filling': [1050, 1400],
  'top-sanded': [1050, 1400], '27': [1920, 2560], brew: [1050, 1400], 'grey-leg': [1050, 1400],
  dylan: [1163, 1400], 'dylan-sanding': [1400, 1050], 'dylan-leg': [1050, 1400], '22': [1920, 2560],
  'base-finished': [1400, 1050], topcoat: [1400, 1050], '30': [1920, 2560], foot: [1050, 1400],
  '26': [2560, 1920], 'end-view': [1050, 1400], '25': [1920, 2560], '28': [1920, 2560],
}

const src = (n: string) => `/work/harvest-journal-${n}.webp`

type FigProps = { n: string; alt: string; caption?: string; className?: string; crop?: 'tall' | 'land' | 'square'; sizes?: string }

function Fig({ n, alt, caption, className = '', crop, sizes = '(min-width: 1024px) 40vw, 100vw' }: FigProps) {
  const [w, h] = SIZES[n]
  const cropClass = crop === 'tall' ? 'aspect-[3/4] object-cover' : crop === 'land' ? 'aspect-[4/3] object-cover' : crop === 'square' ? 'aspect-square object-cover' : 'h-auto'
  return (
    <figure className={className} data-full={src(n)}>
      <Image src={src(n)} alt={alt} width={w} height={h} sizes={sizes} className={`w-full cursor-zoom-in rounded-sm ${cropClass}`} />
      {caption && <figcaption className="mt-2 text-sm leading-snug text-muted-foreground">{caption}</figcaption>}
    </figure>
  )
}

// Photos floated beside the text, offset into the margin on wide screens.
const floatR = 'my-6 md:float-right md:my-1 md:mb-4 md:ml-7 md:w-[46%] xl:-mr-[14%]'
const floatL = 'my-6 md:float-left md:my-1 md:mb-4 md:mr-7 md:w-[46%] xl:-ml-[14%]'
const sm = 'md:w-[38%]'
const breakout = 'my-8 xl:-mx-[16%]'
const grid3 = `grid grid-cols-2 gap-3.5 md:grid-cols-3 ${breakout}`
const grid2 = `grid grid-cols-2 gap-3.5 ${breakout}`

const h2 = 'mb-5 font-display text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-balance md:text-4xl'
const section = 'scroll-mt-24 pb-14 md:pb-16 after:clear-both after:table after:content-[""]'
const prose = 'flex flex-col gap-4 text-[17px] leading-relaxed text-pretty'

const stages = [
  { id: 'rescue', n: '1', label: 'The rescue', sub: 'Out of the trees' },
  { id: 'joinery', n: '13', label: 'The joinery', sub: 'Freeing old glue' },
  { id: 'authentic', n: 'old-finish', label: 'Authenticity', sub: 'What we kept' },
  { id: 'epoxy', n: '17', label: 'Marine repairs', sub: 'Seal, don’t hide' },
  { id: 'whitewash', n: 'dylan-sanding', label: 'The whitewash', sub: 'Grey, then white' },
  { id: 'details', n: 'foot', label: 'The details', sub: 'Built for weather' },
]

const kept = [
  ['Warped boards and weather checks', 'Flattened by hand only where water would sit.'],
  ['The original square nails', 'Sealed with clear epoxy and left on show.'],
  ['Mismatched, hand-joined legs', 'Old beams that were never the same size.'],
  ['Dents, scrapes and worn paint', 'A chip from moving it into the barn, a scrape from fixing the old lawnmower.'],
]

const steps = [
  ['Brew the iron acetate', 'Steel wool soaked in vinegar for a set time. Brew it too long or apply too much and the wood turns dark brown, so testing is critical.'],
  ['Add tannin with tea', 'Oak is rich in tannins, but Douglas fir has very little. A strong brew of tea goes on first to give the stain something to react with.'],
  ['Let the grey come up', 'Applied in the right order, the acetate reacts with the tannin and turns the wood a weathered grey. It is magical to watch.'],
  ['Mix the right white', 'Store-bought whitewash was “the wrong colour of white.” A custom blend, with porch paint for adhesion and UV protection, matched the grey.'],
  ['Rub in, board by board', 'Worked in one board at a time, heavier in some areas and lighter in others, until it looked like a solid coat.'],
  ['Sand back and repeat', 'Festool slowed to speed 3 to carve out the grain, then a whiter coat and more sanding, until it looked just right.'],
]

const notes = [
  ['Joinery', 'Original hand-cut through mortise and tenon, reglued, wedged and reinforced with hidden GRK fasteners'],
  ['Repairs', 'WEST SYSTEM 105 epoxy, 405 Filleting Blend with iron oxide, clear epoxy in nail holes, Titebond III'],
  ['Top', 'Flattened by sanding only, 60 to 320 grit; no jointer or planer'],
  ['Colour', 'Tea for tannin, then iron acetate, under a custom whitewash blend with porch paint'],
  ['Topcoat', 'Water-based marine clear, satin, 7 coats, wet-rubbed at 2000 grit'],
  ['Feet', 'Inset corrugated rubber, epoxied and fixed with stainless steel screws'],
]

export function HarvestStory() {
  return (
    <Lightbox>
      {/* Hero: the finished table full width, title panel over its lower edge */}
      <header className="relative bg-foreground">
        <div className="relative h-[min(74svh,720px)] overflow-hidden">
          <Image src={src('26')} alt="The restored harvest table with its whitewashed top, in the workshop" fill priority sizes="100vw" className="object-cover object-[50%_60%]" />
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-foreground/80 to-transparent" aria-hidden="true" />
        </div>
        <div className="relative mx-auto -mt-16 max-w-7xl px-5 md:-mt-36 md:px-10">
          <div className="reveal max-w-3xl rounded-t-sm bg-background p-6 md:p-12">
            <Link href="/projects/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
              <ArrowLeft className="size-4" aria-hidden="true" />
              Project journal
            </Link>
            <h1 className="mt-6 font-display text-4xl font-medium leading-[0.98] tracking-[-0.035em] text-balance md:text-6xl">
              Saving a Harvest Table from the Firewood Pile
            </h1>
            <p className="mt-5 max-w-[40em] text-lg leading-relaxed text-muted-foreground md:text-xl">
              How we rebuilt an old fir farmhouse table to live in full sun and rain in the Blue Mountains, without sanding away a single year of its history.
            </p>
            <p className="mt-5 text-sm text-muted-foreground">
              <b className="font-medium text-foreground">Mike Cullen, Cullen Contracting</b>
              <br />
              November 30, 2026
            </p>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="bg-background">
        {/* The restoration, stage by stage */}
        <nav aria-label="The restoration, stage by stage" className="mx-auto max-w-7xl px-5 pt-2 md:px-10">
          <ol className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 md:grid md:grid-cols-6 md:overflow-visible">
            {stages.map((s) => (
              <li key={s.id} className="w-[120px] shrink-0 snap-start md:w-auto">
                <a href={`#${s.id}`} className="group block">
                  <Image src={src(s.n)} alt="" width={SIZES[s.n][0]} height={SIZES[s.n][1]} sizes="(min-width: 768px) 16vw, 120px" className="aspect-square w-full rounded-sm object-cover transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none" />
                  <span className="mt-2 block text-sm font-medium leading-tight">{s.label}</span>
                  <small className="block text-[13px] text-muted-foreground">{s.sub}</small>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="px-5 pt-12 md:px-10 md:pt-16">
          <div className="mx-auto max-w-[680px]">
            <section id="rescue" className={section}>
              <h2 className={h2}>A table nobody planned to keep</h2>
              <Fig n="1" alt="The old harvest table sitting in a clearing among evergreens" caption="Where it started: moved into the trees to make room for the new patio." className={floatR} />
              <div className={prose}>
                <p className="first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-display first-letter:text-[4.1em] first-letter:font-medium first-letter:leading-[0.82] first-letter:text-accent">
                  This past summer I was hired for landscaping work near Collingwood, my favourite area to work in. It reminds me of the place I grew up: rivers, fishing, hiking trails, and Blue Mountain in the landscape around every turn. Some of my happiest moments of the season were the drives to and from that job.
                </p>
                <p>The work was a front walkway in some of the finest granite flagstone I have ever laid, and a herringbone patio at the back of the house. Both demand exact layout and careful attention to detail.</p>
                <p>An old harvest table stood in the way. Every time we moved it, another piece came off. Once the client decided it wouldn’t go back on the new patio, we parked it in the trees. I asked if she wanted it cut up for firewood, or if I could try bringing it back to life. We never discussed the process. She simply trusted me to do it right.</p>
              </div>
            </section>

            <section id="joinery" className={section}>
              <h2 className={h2}>Older, and better made, than it looked</h2>
              <Fig n="2" alt="The table top lifting away from its frame" caption="Back home, with the top boards already separating from the frame." className={`${floatL} ${sm}`} />
              <div className={prose}>
                <p>Once the landscaping was finished I brought it home and took it apart to check for rot and weak joints. Structurally it needed a major repair, but there was no rot anywhere, and the character was incredible. The real enemies were surface growth and a coating someone had applied about ten years ago that was never meant for outdoors.</p>
                <p>Up close, the table was much older than it first appeared. The top boards were joined with square-headed nails cut at both ends, used where we would use dowels or biscuits today. The legs looked like old 4x4 beams, nothing fancy and not even the same size. But someone had taken the time to hand-cut through mortise and tenon joints to tie them into the aprons. Weather had pulled them out of square, but otherwise they were perfect.</p>
              </div>
              <Fig n="13" alt="Close-up of a hand-cut through mortise and tenon joint" caption="A hand-cut through mortise and tenon, still tight after all these years." className={`${floatR} ${sm}`} />
              <div className={prose}>
                <p className="mt-4">Given its age, I was betting the table had been assembled with hide glue, which softens with heat and lets a joint come apart without damage. It worked on three of the four legs. The fourth had been reglued at some point with modern yellow glue, so I sliced that joint apart with an oscillating saw and a very sharp, thin blade. Every joint was then cleaned, reglued, wedged, and clamped straight and square.</p>
              </div>
              <div className={`clear-both ${grid3}`}>
                <Fig n="glue-up" alt="Leg joints being reglued with clamps" caption="Regluing the leg joints." crop="tall" sizes="(min-width: 768px) 30vw, 50vw" />
                <Fig n="clamps" alt="Several clamps on a leg joint" caption="Wedged and clamped while the glue sets." crop="tall" sizes="(min-width: 768px) 30vw, 50vw" />
                <Fig n="9" alt="A framing square held against a leg and apron" caption="Checked for square before moving on." crop="tall" sizes="(min-width: 768px) 30vw, 50vw" />
              </div>
            </section>

            <section className={section}>
              <h2 className={h2}>Restoring for the weather, not the calendar</h2>
              <div className={prose}>
                <p>This table was going straight back onto a patio with full sun and no cover from the rain, so a museum-style restoration was never an option. I approached it the way I would a wooden boat: function first, while keeping the look true to its age.</p>
              </div>
              <Fig n="10" alt="Long structural screws next to a reinforced leg joint" caption="GRK structural screws, driven where you only see them with the table upside down." className={`${floatL} mt-4`} />
              <div className={prose}>
                <p className="mt-4">Glue alone would not hold those mortise and tenons through years of Ontario weather, so every joint was reinforced with GRK structural fasteners. People had already driven screws and nails into these legs over the years; this was simply a better, hidden version of the same idea.</p>
                <blockquote className="my-4 border-l-[3px] border-accent py-1 pl-5 font-display text-2xl font-medium leading-snug tracking-[-0.02em] md:text-[27px]">
                  The rule was simple: anything you can see with the table standing on its legs stays as authentic as possible.
                </blockquote>
                <p>That meant going over every board on its own, closing cracks and sealing holes without taking away from its age. To do that, we turned to proven modern materials.</p>
              </div>
              <div className={`clear-both ${grid3}`}>
                <Fig n="fasten" alt="Drill and fasteners at the base of a leg" caption="Fastening from the hidden side." crop="tall" sizes="(min-width: 768px) 30vw, 50vw" />
                <Fig n="8" alt="A leg showing old screw holes" caption="Old holes from past repairs, waiting to be sealed." crop="tall" sizes="(min-width: 768px) 30vw, 50vw" />
                <Fig n="frame" alt="The reassembled table frame in the shop" caption="The frame back together, solid and square." crop="tall" sizes="(min-width: 768px) 30vw, 50vw" />
              </div>
            </section>
          </div>

          {/* Dark band: what makes a true farmhouse table */}
          <section id="authentic" className="-mx-5 mb-14 scroll-mt-24 bg-foreground px-5 py-14 text-primary-foreground md:-mx-10 md:mb-16 md:px-10 md:py-20">
            <div className="mx-auto grid max-w-[980px] items-start gap-8 md:grid-cols-[1.1fr_1fr] md:gap-12">
              <div>
                <h2 className={`${h2} text-primary-foreground`}>What makes a true farmhouse table</h2>
                <div className={`${prose} text-primary-foreground/80`}>
                  <p>To me, a farmhouse table was a working table on a working farm. Maybe it held produce for sale in the fall, or sat the whole family around an outdoor feast. It was probably built from spare barn boards and looked after by the farmer for a lifetime: a quick sand and a fresh coat of paint every few years, whenever there was paint to spare, and nothing more.</p>
                  <p>Those years leave grey undertones in the wood as the weather draws out the tannins. A run through the planer would have been easy, and it would have erased all of it. So we kept the marks on purpose:</p>
                </div>
                <ul className="mt-4">
                  {kept.map(([title, body]) => (
                    <li key={title} className="border-t border-primary-foreground/15 py-3 text-base text-primary-foreground/80">
                      <b className="block font-medium text-primary-foreground">{title}</b>
                      {body}
                    </li>
                  ))}
                </ul>
              </div>
              <Fig n="old-finish" alt="The table back together in its original dark finish, on a driveway" caption="Before the finish: back together and still wearing its old dark coating." className="[&_figcaption]:text-primary-foreground/65" />
            </div>
          </section>

          <div className="mx-auto max-w-[680px]">
            <section id="epoxy" className={section}>
              <h2 className={h2}>Sealing every crack without hiding it</h2>
              <Fig n="19" alt="Cans of WEST SYSTEM 105 resin and hardener" caption="WEST SYSTEM 105, the same epoxy I trust on boats." className={`${floatR} ${sm}`} />
              <div className={prose}>
                <p>For repairs we used WEST SYSTEM marine epoxy, which I know well from boat work. It is structural, it works as a filler, and it can be tinted. Cracks that could be pulled closed were reglued with Titebond III for water resistance. Everything else was filled with epoxy.</p>
                <p>For the larger gaps and checks I mixed 405 Filleting Blend with iron oxide pigment, so the fill reads as old, dark wood. The nail holes were different: I wanted them to stay visible, so they were filled with clear epoxy. The first few coats soak into the end grain, so it took several applications, but in the end we didn’t lose a single hole and every one is waterproof.</p>
              </div>
              <div className={`clear-both ${grid2}`}>
                <Fig n="17" alt="Black tinted epoxy filling a long crack in a board" caption="Tinted filler going into the larger cracks." crop="tall" sizes="(min-width: 768px) 45vw, 50vw" />
                <Fig n="18" alt="Several boards with dark epoxy repairs" caption="Once sanded back, the fill reads as aged wood." crop="tall" sizes="(min-width: 768px) 45vw, 50vw" />
              </div>
              <Fig n="16" alt="A belt sander on a long top board" caption="No jointer, no planer: the cupping came out with sanders." className={`${floatL} ${sm}`} />
              <div className={prose}>
                <p>The top was a different challenge. Years of sun had cupped the boards, so water pooled in their centres. To keep them authentic, nothing went near a jointer or planer. A belt sander took down most of the cup, then the Festool worked each board from 60 up to 320 grit. We went through boxes of discs. Then came the same routine with the epoxy: bond and fill, sand, fill, sand, fill, adding pigment and shading as needed, and preserving every natural defect.</p>
                <p>The two best boards were the middle pair with the square nails. We moved them to the outside edges, where their character can be seen.</p>
              </div>
              <div className={`clear-both ${grid3}`}>
                <Fig n="top-filling" alt="Top boards with glue and epoxy repairs in progress" caption="Gluing and filling the checks." crop="tall" sizes="(min-width: 768px) 30vw, 50vw" />
                <Fig n="top-sanded" alt="Sanded top boards with repairs blended in" caption="Sanded: the repairs blend into the fir." crop="tall" sizes="(min-width: 768px) 30vw, 50vw" />
                <Fig n="27" alt="Close-up of a square nail head in the finished top" caption="An original square nail, sealed and kept." crop="tall" sizes="(min-width: 768px) 30vw, 50vw" />
              </div>
            </section>
          </div>

          {/* Light band: the whitewash method */}
          <section id="whitewash" className="-mx-5 mb-14 scroll-mt-24 border-y bg-card px-5 py-14 md:-mx-10 md:mb-16 md:px-10 md:py-20">
            <div className="mx-auto max-w-[980px]">
              <h2 className={h2}>Perfecting the whitewash</h2>
              <p className="max-w-[680px] text-[17px] leading-relaxed text-pretty">
                The client wanted a whitewash. There is a lot more to a good one than most people realize, and when it is done right you can see the difference. The base, made of old beams that had already seen plenty of weather, needed little more than a light sanding to bring out the dark lines in the stressed areas. The real work was building the colour underneath.
              </p>
              <ol className="mt-6 grid gap-x-7 gap-y-6 md:grid-cols-3">
                {steps.map(([title, body], i) => (
                  <li key={title} className="border-t-2 border-foreground pt-3.5">
                    <span className="mb-1 block text-[13px] font-medium text-accent">Step {i + 1}</span>
                    <h3 className="mb-2 font-display text-lg font-medium tracking-[-0.02em]">{title}</h3>
                    <p className="text-[15.5px] leading-relaxed text-muted-foreground">{body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <div className="mx-auto max-w-[680px]">
            <section className={section}>
              <div className={`${grid2} mt-0`}>
                <Fig n="brew" alt="A jar of dark tea and iron acetate brew sitting on the table frame" caption="The brew, ready to test on the frame." crop="land" sizes="(min-width: 768px) 45vw, 50vw" />
                <Fig n="grey-leg" alt="A table leg turned grey after the iron acetate" caption="The grey coming up through the grain on a leg." crop="land" sizes="(min-width: 768px) 45vw, 50vw" />
              </div>
              <h2 className={h2}>An artist’s eye for white</h2>
              <div className="mb-2 grid items-start gap-5 sm:grid-cols-[120px_1fr] md:grid-cols-[200px_1fr] md:gap-7">
                <Image src={src('dylan')} alt="Portrait of Dylan Cullen" width={SIZES.dylan[0]} height={SIZES.dylan[1]} sizes="200px" className="aspect-square w-[150px] rounded-full object-cover object-[50%_30%] sm:w-full" />
                <div className={prose}>
                  <p>The whitewash belongs to my daughter, <b className="font-medium">Dylan Cullen</b>, a fine arts graduate of the University of Guelph. She brought a real understanding of colour palettes, tones and accents. Once she knew the scope, she researched the history and techniques of whitewash and quickly had a clear picture of how the finished table should look.</p>
                  <p>We gave her complete trust, and she is a true pro. She is fascinating to watch, and the result is stunning. This was easily one of the most satisfying projects I have done with her.</p>
                </div>
              </div>
              <Fig n="dylan-sanding" alt="Dylan sanding the whitewashed frame outdoors with a Festool sander" caption="Dylan carving the grain back out of the white with the Festool." className={breakout} sizes="(min-width: 1024px) 70vw, 100vw" />
              <div className={grid2}>
                <Fig n="dylan-leg" alt="Dylan sanding a leg while sitting on a drop cloth" caption="Every leg gets its own attention." crop="tall" sizes="(min-width: 768px) 45vw, 50vw" />
                <Fig n="22" alt="The top boards in a solid coat of white" caption="The top looks solid white before sanding brings the grain back." crop="tall" sizes="(min-width: 768px) 45vw, 50vw" />
              </div>
              <Fig n="base-finished" alt="The whitewashed base, with grain and grey showing through" caption="The finished base, with grain and grey undertones under the white." className={breakout} sizes="(min-width: 1024px) 70vw, 100vw" />
            </section>

            <section id="details" className={section}>
              <h2 className={h2}>Built to live outdoors</h2>
              <Fig n="topcoat" alt="The finished table in the shop" caption="Seven coats of marine clear coat, rubbed down to satin." className={floatR} />
              <div className={prose}>
                <p>The topcoat had to be waterproof, not merely water-resistant, and it had to get along with the stain and paint beneath it. Robinsons Hardware’s marine department set us up with a water-based clear coat with high UV protection, the same kind used on wooden boats. Flat isn’t made, so we special-ordered satin. Seven coats went on, followed by a wet rub with 2000-grit paper to knock down the shine.</p>
                <p>Fitting the top took some patience. The boards were quite warped, so I hand-planed the high spots to bring the top reasonably flat. Each board sits with a small gap to let rain drain through, and is fastened with pocket holes and GRK screws. A few new structural pieces went underneath, but every board can still move on its own with the seasons without cracking.</p>
              </div>
              <Fig n="30" alt="Underside of the table showing cleats and fasteners" caption="Underneath: new cleats, pocket holes and GRK screws." className={`${floatL} ${sm} mt-4`} />
              <Fig n="foot" alt="A leg tip chiselled out to receive a rubber insert" caption="A leg tip chiselled out for its rubber foot." className={`${floatR} ${sm} mt-4`} />
              <div className={prose}>
                <p className="mt-4">One last touch. Outdoors, the bottoms of the legs would sit wet after every rain. I chiselled out each leg tip and inset a custom foot cut from a corrugated rubber mat, epoxied in to seal the end grain and reinforced with stainless steel screws. Because the feet are inset, they won’t break off when the table is moved. Water now runs freely underneath, and the profile is low enough that you hardly notice them.</p>
              </div>
              <div className="clear-both mb-7 mt-2 rounded-sm border bg-card px-6 py-5">
                <h3 className="mb-3 font-display text-xl font-medium tracking-[-0.02em]">Project notes</h3>
                <dl className="grid gap-x-5 gap-y-2 text-[15.5px] sm:grid-cols-[max-content_1fr]">
                  {notes.map(([k, v]) => (
                    <div key={k} className="contents">
                      <dt className="font-medium">{k}</dt>
                      <dd className="mb-1.5 text-muted-foreground sm:mb-0">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>

            <section className={section}>
              <h2 className={h2}>The finished table</h2>
              <Fig n="26" alt="Full view of the restored whitewashed harvest table" caption="Ready to go home to the Blue Mountains." className={breakout} sizes="(min-width: 1024px) 70vw, 100vw" />
              <div className={grid3}>
                <Fig n="end-view" alt="The table from one end" caption="Whitewash over old Douglas fir." crop="tall" sizes="(min-width: 768px) 30vw, 50vw" />
                <Fig n="25" alt="A corner and leg of the finished table" caption="Hand-worked edges and a weathered leg." crop="tall" sizes="(min-width: 768px) 30vw, 50vw" />
                <Fig n="28" alt="Close view of the finished top boards" caption="Drainage gaps between the boards." crop="tall" sizes="(min-width: 768px) 30vw, 50vw" />
              </div>
            </section>
          </div>
        </article>

        <div className="px-4 py-12 text-center md:py-20">
          <p className="font-display text-3xl font-medium tracking-[-0.02em] md:text-4xl">“Pleasure in the job puts perfection in the work.”</p>
          <p className="mt-3 text-muted-foreground">Aristotle</p>
        </div>

        <section className="bg-foreground px-5 py-12 text-primary-foreground md:px-10 md:py-16">
          <div className="mx-auto grid max-w-[980px] items-center gap-8 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="mb-3 font-display text-3xl font-medium tracking-[-0.03em] md:text-4xl">Have a piece worth saving?</h2>
              <p className="text-primary-foreground/80">Cullen Contracting restores furniture and builds custom cabinetry, landscapes and hardscapes in Barrie, Collingwood and the surrounding area. Get in touch to talk about your project.</p>
            </div>
            <p className="text-[15px] leading-[1.9] text-primary-foreground/65">
              Furniture restoration
              <br />
              Cabinetmaking
              <br />
              Landscaping and hardscape
            </p>
          </div>
        </section>
      </main>
    </Lightbox>
  )
}
