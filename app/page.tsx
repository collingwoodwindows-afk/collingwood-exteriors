import Image from 'next/image'

const services = [
  { name: 'Custom stonework', text: 'Natural stone terraces, entries and steps designed around the house and the way you use it.', image: '/work/hero-dusk.webp', alt: 'Concept image of a natural stone terrace at dusk' },
  { name: 'Exterior lighting', text: 'Architectural lighting for paths, stone walls and outdoor rooms, with premium fixtures selected for the setting.', image: '/work/lighting-path.webp', alt: 'Concept image of warm lighting along a stone garden path' },
  { name: 'Custom railings', text: 'Railing designs that complement the stone, frame the view and fit the architecture.', image: '/work/rail-glass.webp', alt: 'Concept image of a glass railing at a waterfront terrace' },
]

export default function Page() {
  const email = process.env.NEXT_PUBLIC_PROJECT_EMAIL?.trim()

  return (
    <>
      <header className="bg-background">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 md:px-10" aria-label="Main navigation">
          <a href="#top" className="font-display text-xl font-semibold tracking-tight">Collingwood Exteriors</a>
          <a href="#consult" className="text-sm font-medium underline underline-offset-4">Project inquiries</a>
        </nav>
      </header>
      <main id="top">
        <section className="relative isolate flex min-h-[65svh] items-end overflow-hidden bg-foreground text-primary-foreground">
          <Image src="/work/hero-dusk.webp" alt="Concept image of a waterfront stone terrace with warm evening lighting" fill priority sizes="100vw" className="-z-10 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-foreground via-foreground/65 to-transparent" />
          <div className="mx-auto w-full max-w-7xl px-5 py-14 md:px-10 md:py-24">
            <p className="text-xs uppercase tracking-[0.22em] text-accent">Collingwood and southern Georgian Bay</p>
            <h1 className="mt-5 max-w-4xl font-display text-5xl font-medium tracking-tight text-balance md:text-8xl">Custom stonework, exterior lighting and railings</h1>
            <a href="#services" className="mt-8 inline-block rounded-sm bg-accent px-5 py-3 text-sm font-medium text-foreground">Explore the services</a>
          </div>
        </section>
        <section id="services" className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
          <h2 className="font-display text-4xl font-medium tracking-tight md:text-6xl">Designed for the property</h2>
          <div className="mt-9 grid gap-7 md:grid-cols-3">
            {services.map((service) => (
              <article key={service.name}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                  <Image src={service.image} alt={service.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-medium">{service.name}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{service.text}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">Concept imagery from the design preview.</p>
        </section>
        <section id="consult" className="bg-primary text-primary-foreground">
          <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
            <h2 className="font-display text-4xl font-medium tracking-tight md:text-6xl">Tell us about your project</h2>
            {email ? <a href={'mailto:' + email + '?subject=Collingwood%20Exteriors%20project%20inquiry'} className="mt-6 inline-block rounded-sm bg-accent px-5 py-3 text-sm font-medium text-foreground">Email a project inquiry</a> : <p className="mt-4 text-primary-foreground/80">Project inquiries will open when the business contact is confirmed.</p>}
          </div>
        </section>
      </main>
      <footer className="mx-auto max-w-7xl px-5 py-6 text-sm text-muted-foreground md:px-10">Collingwood Exteriors · Southern Georgian Bay</footer>
    </>
  )
}
