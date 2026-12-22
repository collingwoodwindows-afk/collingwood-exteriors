import { ProjectPhoto } from '@/components/site/project-photo'
import { Lightbox } from '@/components/site/lightbox'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import './harvest-blog.css'

/*
 * The Blue Mountains Harvest Table: the original blog, ported as written.
 * Layout, colours and wording are the blog's; only the typeface is the site's.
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
  '26': [2560, 1920], 'underside-feet': [2560, 1920], 'end-view': [1050, 1400], '25': [1920, 2560], '28': [1920, 2560],
}

const src = (n: string) => `/work/harvest-journal-${n}.webp`

function Img({ n, alt, sizes = '(min-width: 1100px) 400px, 100vw', priority, eager }: { n: string; alt: string; sizes?: string; priority?: boolean; eager?: boolean }) {
  const [w, h] = SIZES[n]
  return <ProjectPhoto src={src(n)} alt={alt} width={w} height={h} sizes={sizes} priority={priority} loading={eager ? 'eager' : undefined} />
}

function Fig({ n, alt, caption, className, sizes }: { n: string; alt: string; caption: string; className?: string; sizes?: string }) {
  return (
    <figure className={className} data-full={src(n)}>
      <Img n={n} alt={alt} sizes={sizes} />
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

const third = '(min-width: 1100px) 300px, 50vw'
const half = '(min-width: 1100px) 450px, 50vw'
const wide = '(min-width: 1100px) 900px, 100vw'
const thumb = '(min-width: 760px) 170px, 120px'

export function HarvestStory() {
  return (
    <Lightbox>
      <div className="hb">
        <header className="hero">
          <div className="hero-photo">
            <Img n="26" alt="The restored harvest table with its whitewashed top, in the workshop" sizes="100vw" priority />
          </div>
          <div className="title"><div>
            <h1>Saving a Harvest Table from the Firewood Pile</h1>
            <p className="dek">How we rebuilt an old fir farmhouse table to live in full sun and rain in the Blue Mountains, without sanding away a single year of its history.</p>
            <p className="by"><b>Mike Cullen, Cullen Contracting</b><br />November 30, 2026</p>
          </div></div>
        </header>

        <main id="main-content" tabIndex={-1}>
          <nav className="stages" aria-label="The restoration, stage by stage">
            <ol>
              <li><a href="#rescue"><Img n="1" alt="" sizes={thumb} eager /><span>The rescue</span><small>Out of the trees</small></a></li>
              <li><a href="#joinery"><Img n="13" alt="" sizes={thumb} eager /><span>The joinery</span><small>Freeing old glue</small></a></li>
              <li><a href="#authentic"><Img n="old-finish" alt="" sizes={thumb} eager /><span>Authenticity</span><small>What we kept</small></a></li>
              <li><a href="#epoxy"><Img n="17" alt="" sizes={thumb} eager /><span>Marine repairs</span><small>Seal, don’t hide</small></a></li>
              <li><a href="#whitewash"><Img n="dylan-sanding" alt="" sizes={thumb} eager /><span>The whitewash</span><small>Grey, then white</small></a></li>
              <li><a href="#details"><Img n="foot" alt="" sizes={thumb} eager /><span>The details</span><small>Built for weather</small></a></li>
            </ol>
          </nav>

          <article>
            <div className="col">

              <section id="rescue">
                <h2>A table nobody planned to keep</h2>
                <Fig className="fr" n="1" alt="The old harvest table sitting in a clearing among evergreens" caption="Where it started: moved into the trees to make room for the new patio." />
                <p className="lead">This past summer I was hired for landscaping work near Collingwood, my favourite area to work in. It reminds me of the place I grew up: rivers, fishing, hiking trails, and Blue Mountain in the landscape around every turn. Some of my happiest moments of the season were the drives to and from that job.</p>
                <p>The work was a front walkway in some of the finest granite flagstone I have ever laid, and a herringbone patio at the back of the house. Both demand exact layout and careful attention to detail.</p>
                <p>An old harvest table stood in the way. Every time we moved it, another piece came off. Once the client decided it wouldn’t go back on the new patio, we parked it in the trees. I asked if she wanted it cut up for firewood, or if I could try bringing it back to life. We never discussed the process. She simply trusted me to do it right.</p>
              </section>

              <section id="joinery">
                <h2>Older, and better made, than it looked</h2>
                <Fig className="fl sm" n="2" alt="The table top lifting away from its frame" caption="Back home, with the top boards already separating from the frame." />
                <p>Once the landscaping was finished I brought it home and took it apart to check for rot and weak joints. Structurally it needed a major repair, but there was no rot anywhere, and the character was incredible. The real enemies were surface growth and a coating someone had applied about ten years ago that was never meant for outdoors.</p>
                <p>Up close, the table was much older than it first appeared. The top boards were joined with square-headed nails cut at both ends, used where we would use dowels or biscuits today. The legs looked like old 4x4 beams, nothing fancy and not even the same size. But someone had taken the time to hand-cut through mortise and tenon joints to tie them into the aprons. Weather had pulled them out of square, but otherwise they were perfect.</p>
                <Fig className="fr sm" n="13" alt="Close-up of a hand-cut through mortise and tenon joint" caption="A hand-cut through mortise and tenon, still tight after all these years." />
                <p>Given its age, I was betting the table had been assembled with hide glue, which softens with heat and lets a joint come apart without damage. It worked on three of the four legs. The fourth had been reglued at some point with modern yellow glue, so I sliced that joint apart with an oscillating saw and a very sharp, thin blade. Every joint was then cleaned, reglued, wedged, and clamped straight and square.</p>
                <div className="grid">
                  <Fig n="glue-up" alt="Leg joints being reglued with clamps" caption="Regluing the leg joints." sizes={third} />
                  <Fig n="clamps" alt="Several clamps on a leg joint" caption="Wedged and clamped while the glue sets." sizes={third} />
                  <Fig n="9" alt="A framing square held against a leg and apron" caption="Checked for square before moving on." sizes={third} />
                </div>
              </section>

              <section>
                <h2>Restoring for the weather, not the calendar</h2>
                <p>This table was going straight back onto a patio with full sun and no cover from the rain, so a museum-style restoration was never an option. I approached it the way I would a wooden boat: function first, while keeping the look true to its age.</p>
                <Fig className="fl" n="10" alt="Long structural screws next to a reinforced leg joint" caption="GRK structural screws, driven where you only see them with the table upside down." />
                <p>Glue alone would not hold those mortise and tenons through years of Ontario weather, so every joint was reinforced with GRK structural fasteners. People had already driven screws and nails into these legs over the years; this was simply a better, hidden version of the same idea.</p>
                <blockquote>The rule was simple: anything you can see with the table standing on its legs stays as authentic as possible.</blockquote>
                <p>That meant going over every board on its own, closing cracks and sealing holes without taking away from its age. To do that, we turned to proven modern materials.</p>
                <div className="grid">
                  <Fig n="fasten" alt="Drill and fasteners at the base of a leg" caption="Fastening from the hidden side." sizes={third} />
                  <Fig n="8" alt="A leg showing old screw holes" caption="Old holes from past repairs, waiting to be sealed." sizes={third} />
                  <Fig n="frame" alt="The reassembled table frame in the shop" caption="The frame back together, solid and square." sizes={third} />
                </div>
              </section>

              <section id="authentic" className="band">
                <div className="col keep">
                  <div>
                    <h2>What makes a true farmhouse table</h2>
                    <p>To me, a farmhouse table was a working table on a working farm. Maybe it held produce for sale in the fall, or sat the whole family around an outdoor feast. It was probably built from spare barn boards and looked after by the farmer for a lifetime: a quick sand and a fresh coat of paint every few years, whenever there was paint to spare, and nothing more.</p>
                    <p>Those years leave grey undertones in the wood as the weather draws out the tannins. A run through the planer would have been easy, and it would have erased all of it. So we kept the marks on purpose:</p>
                    <ul>
                      <li><b>Warped boards and weather checks</b>Flattened by hand only where water would sit.</li>
                      <li><b>The original square nails</b>Sealed with clear epoxy and left on show.</li>
                      <li><b>Mismatched, hand-joined legs</b>Old beams that were never the same size.</li>
                      <li><b>Dents, scrapes and worn paint</b>A chip from moving it into the barn, a scrape from fixing the old lawnmower.</li>
                    </ul>
                  </div>
                  <Fig n="old-finish" alt="The table back together in its original dark finish, on a driveway" caption="Before the finish: back together and still wearing its old dark coating." sizes={half} />
                </div>
              </section>

              <section id="epoxy">
                <h2>Sealing every crack without hiding it</h2>
                <Fig className="fr sm" n="19" alt="Cans of WEST SYSTEM 105 resin and hardener" caption="WEST SYSTEM 105, the same epoxy I trust on boats." />
                <p>For repairs we used WEST SYSTEM marine epoxy, which I know well from boat work. It is structural, it works as a filler, and it can be tinted. Cracks that could be pulled closed were reglued with Titebond III for water resistance. Everything else was filled with epoxy.</p>
                <p>For the larger gaps and checks I mixed 405 Filleting Blend with iron oxide pigment, so the fill reads as old, dark wood. The nail holes were different: I wanted them to stay visible, so they were filled with clear epoxy. The first few coats soak into the end grain, so it took several applications, but in the end we didn’t lose a single hole and every one is waterproof.</p>
                <div className="grid two">
                  <Fig n="17" alt="Black tinted epoxy filling a long crack in a board" caption="Tinted filler going into the larger cracks." sizes={half} />
                  <Fig n="18" alt="Several boards with dark epoxy repairs" caption="Once sanded back, the fill reads as aged wood." sizes={half} />
                </div>
                <Fig className="fl sm" n="16" alt="A belt sander on a long top board" caption="No jointer, no planer: the cupping came out with sanders." />
                <p>The top was a different challenge. Years of sun had cupped the boards, so water pooled in their centres. To keep them authentic, nothing went near a jointer or planer. A belt sander took down most of the cup, then the Festool worked each board from 60 up to 320 grit. We went through boxes of discs. Then came the same routine with the epoxy: bond and fill, sand, fill, sand, fill, adding pigment and shading as needed, and preserving every natural defect.</p>
                <p>The two best boards were the middle pair with the square nails. We moved them to the outside edges, where their character can be seen.</p>
                <div className="grid">
                  <Fig n="top-filling" alt="Top boards with glue and epoxy repairs in progress" caption="Gluing and filling the checks." sizes={third} />
                  <Fig n="top-sanded" alt="Sanded top boards with repairs blended in" caption="Sanded: the repairs blend into the fir." sizes={third} />
                  <Fig n="27" alt="Close-up of a square nail head in the finished top" caption="An original square nail, sealed and kept." sizes={third} />
                </div>
              </section>

              <section id="whitewash" className="wash">
                <div className="col">
                  <h2>Perfecting the whitewash</h2>
                  <p>The client wanted a whitewash. There is a lot more to a good one than most people realize, and when it is done right you can see the difference. The base, made of old beams that had already seen plenty of weather, needed little more than a light sanding to bring out the dark lines in the stressed areas. The real work was building the colour underneath.</p>
                  <ol className="steps">
                    <li><h3>Brew the iron acetate</h3><p>Steel wool soaked in vinegar for a set time. Brew it too long or apply too much and the wood turns dark brown, so testing is critical.</p></li>
                    <li><h3>Add tannin with tea</h3><p>Oak is rich in tannins, but Douglas fir has very little. A strong brew of tea goes on first to give the stain something to react with.</p></li>
                    <li><h3>Let the grey come up</h3><p>Applied in the right order, the acetate reacts with the tannin and turns the wood a weathered grey. It is magical to watch.</p></li>
                    <li><h3>Mix the right white</h3><p>Store-bought whitewash was “the wrong colour of white.” A custom blend, with porch paint for adhesion and UV protection, matched the grey.</p></li>
                    <li><h3>Rub in, board by board</h3><p>Worked in one board at a time, heavier in some areas and lighter in others, until it looked like a solid coat.</p></li>
                    <li><h3>Sand back and repeat</h3><p>Festool slowed to speed 3 to carve out the grain, then a whiter coat and more sanding, until it looked just right.</p></li>
                  </ol>
                </div>
              </section>

              <section>
                <div className="grid two land" style={{ marginTop: 0 }}>
                  <Fig n="brew" alt="A jar of dark tea and iron acetate brew sitting on the table frame" caption="The brew, ready to test on the frame." sizes={half} />
                  <Fig n="grey-leg" alt="A table leg turned grey after the iron acetate" caption="The grey coming up through the grain on a leg." sizes={half} />
                </div>
                <h2>An artist’s eye for white</h2>
                <div className="dylan">
                  <Img n="dylan" alt="Portrait of Dylan Cullen" sizes="200px" />
                  <div>
                    <p>The whitewash belongs to my daughter, <b>Dylan Cullen</b>, a fine arts graduate of the University of Guelph. She brought a real understanding of colour palettes, tones and accents. Once she knew the scope, she researched the history and techniques of whitewash and quickly had a clear picture of how the finished table should look.</p>
                    <p>We gave her complete trust, and she is a true pro. She is fascinating to watch, and the result is stunning. This was easily one of the most satisfying projects I have done with her.</p>
                  </div>
                </div>
                <Fig className="wide" n="dylan-sanding" alt="Dylan sanding the whitewashed frame outdoors with a Festool sander" caption="Dylan carving the grain back out of the white with the Festool." sizes={wide} />
                <div className="grid two">
                  <Fig n="dylan-leg" alt="Dylan sanding a leg while sitting on a drop cloth" caption="Every leg gets its own attention." sizes={half} />
                  <Fig n="22" alt="The top boards in a solid coat of white" caption="The top looks solid white before sanding brings the grain back." sizes={half} />
                </div>
                <Fig className="wide" n="base-finished" alt="The whitewashed base, with grain and grey showing through" caption="The finished base, with grain and grey undertones under the white." sizes={wide} />
              </section>

              <section id="details">
                <h2>Built to live outdoors</h2>
                <Fig className="fr" n="topcoat" alt="The finished table in the shop" caption="Seven coats of marine clear coat, rubbed down to satin." />
                <p>The topcoat had to be waterproof, not merely water-resistant, and it had to get along with the stain and paint beneath it. Robinsons Hardware’s marine department set us up with a water-based clear coat with high UV protection, the same kind used on wooden boats. Flat isn’t made, so we special-ordered satin. Seven coats went on, followed by a wet rub with 2000-grit paper to knock down the shine.</p>
                <p>Fitting the top took some patience. The boards were quite warped, so I hand-planed the high spots to bring the top reasonably flat. Each board sits with a small gap to let rain drain through, and is fastened with pocket holes and GRK screws. A few new structural pieces went underneath, but every board can still move on its own with the seasons without cracking.</p>
                <p>One last touch. Outdoors, the bottoms of the legs would sit wet after every rain. I chiselled out each leg tip and inset a custom foot cut from a corrugated rubber mat, epoxied in to seal the end grain and reinforced with stainless steel screws. Because the feet are inset, they won’t break off when the table is moved. Water now runs freely underneath, and the profile is low enough that you hardly notice them.</p>
                <div className="pair" style={{ gridTemplateColumns: '3fr 5.333fr' }}>
                  <Fig n="foot" alt="A leg tip chiselled out to receive a rubber insert" caption="A leg tip chiselled out for its rubber foot." sizes="(min-width: 1100px) 270px, 30vw" />
                  <Fig n="underside-feet" alt="The table upside down, showing new cleats, pocket holes and the inset rubber feet" caption="Underneath: new cleats, pocket holes and GRK screws, with the inset rubber feet in place." sizes="(min-width: 1100px) 630px, 70vw" />
                </div>
                <div className="spec">
                  <h3>Project notes</h3>
                  <dl>
                    <dt>Joinery</dt><dd>Original hand-cut through mortise and tenon, reglued, wedged and reinforced with hidden GRK fasteners</dd>
                    <dt>Repairs</dt><dd>WEST SYSTEM 105 epoxy, 405 Filleting Blend with iron oxide, clear epoxy in nail holes, Titebond III</dd>
                    <dt>Top</dt><dd>Flattened by sanding only, 60 to 320 grit; no jointer or planer</dd>
                    <dt>Colour</dt><dd>Tea for tannin, then iron acetate, under a custom whitewash blend with porch paint</dd>
                    <dt>Topcoat</dt><dd>Water-based marine clear, satin, 7 coats, wet-rubbed at 2000 grit</dd>
                    <dt>Feet</dt><dd>Inset corrugated rubber, epoxied and fixed with stainless steel screws</dd>
                  </dl>
                </div>
              </section>

              <section>
                <h2>The finished table</h2>
                <Fig className="wide" n="26" alt="Full view of the restored whitewashed harvest table" caption="Ready to go home to the Blue Mountains." sizes={wide} />
                <div className="grid">
                  <Fig n="end-view" alt="The table from one end" caption="Whitewash over old Douglas fir." sizes={third} />
                  <Fig n="25" alt="A corner and leg of the finished table" caption="Hand-worked edges and a weathered leg." sizes={third} />
                  <Fig n="28" alt="Close view of the finished top boards" caption="Drainage gaps between the boards." sizes={third} />
                </div>
              </section>

            </div>
          </article>

          <div className="close">
            <q>Pleasure in the job puts perfection in the work.</q>
            <p>Aristotle</p>
          </div>

          <div className="foot">
            <div className="col">
              <div>
                <h2>Have a piece worth saving?</h2>
                <p>We restore tables and furniture, and build new ones, for homes in Collingwood, The Blue Mountains and southern Georgian Bay. Send a photo and we will tell you what it needs.</p>
                <Link href="/#consult" className="scene-button">Start a conversation <ArrowUpRight size={17} aria-hidden="true" /></Link>
              </div>
              <div className="tags">Furniture restoration<br />Cabinetmaking<br />Landscaping and hardscape</div>
            </div>
          </div>
        </main>
      </div>
    </Lightbox>
  )
}
