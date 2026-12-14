import { site } from '@/lib/site'

const mono = 'font-mono text-[12px] uppercase tracking-[0.18em]'
const display = 'font-display font-light tracking-[-0.03em]'
const r = (n: string) => `/work/responsive/${n}-1080.webp`

const materials = [
  { n: '01', name: 'Stone', line: 'Granite and flagstone entries, walks, patios and steps, every joint cut to fit.', src: r('entry-joints'), alt: 'Hand-cut granite joints beside a river stone drain', href: '/services/natural-stone/', pos: '50% 50%' },
  { n: '02', name: 'Rail', line: 'Aluminum picket and glass railings for steps, porches and decks.', src: r('rail-picket-stone-steps'), alt: 'Aluminum picket railing on stone steps', href: '/services/railings/', pos: '55% 50%' },
  { n: '03', name: 'Light', line: 'Path, step and tree lighting that makes the stonework read at night.', src: '/work/lighting-path.webp', alt: 'Low-voltage lighting along a flagstone path', href: '/services/landscape-lighting/', pos: '22% 80%' },
  { n: '04', name: 'Cedar', line: 'Decks, privacy screens and outdoor tables built in our own shop.', src: r('deck-screen-outer'), alt: 'Stained privacy screen with a cedar cap on a deck', href: '/services/custom-decks/', pos: '72% 45%' },
]

const steps = [
  { n: '01', t: 'Layout.', d: 'Lines, levels and the 2% fall away from the house, set on site.', src: r('entry-layout'), alt: 'Laying out the entry beneath the timber canopy' },
  { n: '02', t: 'Laying.', d: 'Muskoka granite dry-fit first, then bedded piece by piece.', src: r('entry-laying'), alt: 'Laying granite on the compacted base' },
  { n: '03', t: 'Drainage.', d: 'A washed river stone border over perforated pipe takes the roof water.', src: r('entry-border'), alt: 'River stone drainage border along the granite' },
  { n: '04', t: 'Finished.', d: 'Hand-scribed joints under 15 mm, swept and ready to walk on.', src: r('entry-outcome'), alt: 'Finished granite entry under a timber porch' },
]

const services = [
  { name: 'Natural stone', line: 'Granite and flagstone entries, walkways, patios, steps and stone-faced porches.', href: '/services/natural-stone/' },
  { name: 'Railings', line: 'Aluminum picket and glass-panel railings, measured on site and fitted to what they stand on.', href: '/services/railings/' },
  { name: 'Landscape lighting', line: 'Low-voltage path, step and tree lighting, planned with the stonework.', href: '/services/landscape-lighting/' },
  { name: 'Decks & screens', line: 'Cedar decks, steps and privacy screens.', href: '/services/custom-decks/' },
  { name: 'Outdoor tables', line: 'Harvest and trestle tables built to order in our shop.', href: '/services/outdoor-tables/' },
  { name: 'Fire features', line: 'Stone fire pits and the patio around them.', href: '/services/fire-features/' },
]

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`${mono} ${light ? 'text-[#D6B07A]' : 'text-[#6E675E]'}`}>{children}</p>
}

export function HomeEditorial() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#0E120F] text-[#F4F1EB] md:min-h-[900px]">
        <img
          src="/work/lighting-path.webp"
          alt="Flagstone path lit at night between birch trees"
          className="ce-hero absolute inset-0 h-full w-full object-cover object-[38%_60%]"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,13,11,.6)_0%,rgba(10,13,11,0)_28%,rgba(10,13,11,0)_45%,rgba(10,13,11,.85)_100%)]" />
        <div className="relative mx-auto grid w-full max-w-[1360px] gap-10 px-5 pb-14 pt-40 md:px-10 lg:grid-cols-3 lg:items-end">
          <div className="flex flex-col gap-7 lg:col-span-2">
            <Eyebrow light>Southern Georgian Bay · Stone · Rail · Light · Cedar</Eyebrow>
            <h1 className={`${display} text-[clamp(52px,8.2vw,128px)] leading-[0.92] [text-wrap:balance]`}>
              Stone, rail and light, <em className="italic">set by hand.</em>
            </h1>
            <div className="flex flex-wrap items-center gap-4">
              <a href="#consult" className="rounded-full bg-[#D6B07A] px-6 py-4 text-[15px] font-semibold text-[#161A17] transition-colors hover:bg-[#E5C592]">Book a site visit</a>
              <a href="/projects/" className="border-b border-[#F4F1EB]/45 px-1 py-4 text-[15px] transition-colors hover:border-[#D6B07A]">See the project journal</a>
            </div>
          </div>
          <div className="flex max-w-sm flex-col gap-3.5 lg:justify-self-end">
            <p className="text-[17px] leading-relaxed text-[#F4F1EB]/85">Granite entries, railings, landscape lighting and cedar, planned together and built by one father-and-son crew.</p>
            <p className="font-mono text-[11.5px] tracking-[0.08em] text-[#F4F1EB]/60">Pictured: flagstone path with low-voltage lighting</p>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="mx-auto grid max-w-[1360px] gap-8 px-5 py-28 md:grid-cols-4 md:px-10 md:py-36">
        <Eyebrow>01 · The approach</Eyebrow>
        <p className={`${display} text-[clamp(30px,3.6vw,54px)] leading-[1.12] [text-wrap:pretty] md:col-span-3`}>
          One property at a time. We walk the site with you, plan the stone, the rail and the light as one piece, then build it ourselves.{' '}
          <span className="text-[#8A8378]">The same crew from the site walk to the last sweep.</span>
        </p>
      </section>

      {/* Materials */}
      <section id="services" className="mx-auto max-w-[1360px] px-5 pb-28 md:px-10 md:pb-36">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#D9D3C8] pb-7">
          <h2 className={`${display} text-[clamp(40px,4.4vw,68px)] leading-none`}>The materials</h2>
          <p className="max-w-sm text-base leading-relaxed text-[#4D4840]">Four materials, one crew. Pick where you want to start.</p>
        </div>
        <div className="grid gap-5 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {materials.map((m) => (
            <a key={m.n} href={m.href} className="group flex flex-col gap-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded bg-[#CFC8BC]">
                <img src={m.src} alt={m.alt} loading="lazy" className="h-full w-full object-cover saturate-[.85] transition-transform duration-700 group-hover:scale-[1.04]" style={{ objectPosition: m.pos }} />
                <span className="absolute left-4 top-4 font-mono text-xs text-[#F4F1EB]">{m.n}</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="font-display text-[34px] leading-none tracking-[-0.02em] transition-colors group-hover:text-[#9A7440]">{m.name}</span>
                <span className="text-[15px] leading-relaxed text-[#4D4840]">{m.line}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Journal feature */}
      <section className="bg-[#1C221E] text-[#F4F1EB]">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-14 px-5 py-28 md:px-10 md:py-32">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
            <div className="flex flex-col gap-5">
              <Eyebrow light>From the project journal · Collingwood · 2025</Eyebrow>
              <h2 className={`${display} text-[clamp(44px,5vw,80px)] leading-[0.98]`}>A granite entry court, <em className="italic">from string line to last joint.</em></h2>
            </div>
            <p className="max-w-md text-[17px] leading-relaxed text-[#F4F1EB]/78 lg:justify-self-end">14 metres of hand-cut Muskoka granite on clay, with the roof water falling straight onto the path line. The base and the drainage underneath are why it stays flat through the freeze.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <figure key={s.n} className="m-0 flex flex-col gap-3.5">
                <div className="aspect-[4/5] overflow-hidden rounded bg-[#2A312C]">
                  <img src={s.src} alt={s.alt} loading="lazy" className="h-full w-full object-cover saturate-[.85]" />
                </div>
                <figcaption className="flex gap-3 text-[14.5px] leading-snug">
                  <span className="font-mono text-[#D6B07A]">{s.n}</span>
                  <span><strong className="font-medium">{s.t}</strong> <span className="text-[#F4F1EB]/70">{s.d}</span></span>
                </figcaption>
              </figure>
            ))}
          </div>
          <a href="/projects/granite-entry-court/" className="self-start border-b border-[#D6B07A] py-1.5 text-[15px] hover:text-[#D6B07A]">Read the full entry journal</a>
        </div>
      </section>

      {/* Base, then finished */}
      <section className="mx-auto flex max-w-[1360px] flex-col gap-9 px-5 pb-12 pt-28 md:px-10 md:pt-36">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className={`${display} text-[clamp(40px,4.4vw,68px)] leading-none`}>Base, then <em className="italic">finished.</em></h2>
          <p className="max-w-sm text-base leading-relaxed text-[#4D4840]">A herringbone patio beside the rear doors: compacted base and edge first, then the pattern carried across the full surface.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            { src: r('patio-base'), alt: 'Patio base and edge before the pavers', label: 'Base', dark: false },
            { src: r('patio-complete'), alt: 'Finished herringbone patio with chairs', label: 'Finished', dark: true },
          ].map((p) => (
            <figure key={p.label} className="relative m-0 aspect-[4/3] overflow-hidden rounded bg-[#CFC8BC]">
              <img src={p.src} alt={p.alt} loading="lazy" className="h-full w-full object-cover saturate-[.85]" />
              <figcaption className={`absolute bottom-4 left-4 rounded-sm px-3 py-2 font-mono text-xs uppercase tracking-[0.1em] ${p.dark ? 'bg-[#161A17] text-[#F4F1EB]' : 'bg-[#F4F1EB] text-[#161A17]'}`}>{p.label}</figcaption>
            </figure>
          ))}
        </div>
        <a href="/projects/patio-restoration/" className="self-start border-b border-[#161A17] py-1.5 text-[15px] hover:text-[#9A7440]">See the patio journal</a>
      </section>

      {/* Services index */}
      <section className="mx-auto max-w-[1360px] px-5 pb-28 pt-20 md:px-10 md:pb-36">
        <div className="mb-7"><Eyebrow>What we build</Eyebrow></div>
        <div className="flex flex-col border-t border-[#D9D3C8]">
          {services.map((s) => (
            <a key={s.name} href={s.href} className="group grid gap-4 border-b border-[#D9D3C8] py-7 md:grid-cols-[1.1fr_1.4fr_auto] md:items-baseline">
              <span className="font-display text-[clamp(30px,3vw,44px)] leading-[1.05] tracking-[-0.02em] transition-colors group-hover:text-[#9A7440]">{s.name}</span>
              <span className="text-[15.5px] leading-relaxed text-[#4D4840]">{s.line}</span>
              <span className="font-mono text-[13px] transition-transform group-hover:translate-x-1 md:justify-self-end">View →</span>
            </a>
          ))}
        </div>
      </section>

      {/* Harvest table */}
      <section className="bg-[#E8E3DA]">
        <div className="mx-auto grid max-w-[1360px] items-center gap-14 px-5 py-28 md:px-10 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-3.5">
            <div className="col-span-2 aspect-[16/10] overflow-hidden rounded bg-[#CFC8BC]"><img src={r('harvest-journal-26')} alt="Finished harvest table in the shop" loading="lazy" className="h-full w-full object-cover saturate-[.85]" /></div>
            <div className="aspect-square overflow-hidden rounded bg-[#CFC8BC]"><img src="/work/harvest-raw.webp" alt="Rough boards before milling" loading="lazy" className="h-full w-full object-cover saturate-[.85]" /></div>
            <div className="aspect-square overflow-hidden rounded bg-[#CFC8BC]"><img src="/work/harvest-joinery.webp" alt="Leg joinery" loading="lazy" className="h-full w-full object-cover saturate-[.85]" /></div>
          </div>
          <div className="flex flex-col gap-5">
            <Eyebrow>From the shop</Eyebrow>
            <h2 className={`${display} text-[clamp(40px,4.2vw,64px)] leading-none`}>The harvest table, <em className="italic">built for one family.</em></h2>
            <p className="text-[17px] leading-relaxed text-[#3F3A33]">Rough boards milled, joined, filled, sanded and topcoated in our shop, then carried out to a backyard in one piece. Outdoor tables are built to order.</p>
            <a href="/harvest-table/" className="self-start border-b border-[#161A17] py-1.5 text-[15px] hover:text-[#9A7440]">Read the table story</a>
          </div>
        </div>
      </section>

      <p className="sr-only">Call {site.phone}</p>
    </>
  )
}
