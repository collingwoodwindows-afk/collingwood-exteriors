const seasons = [
  { name: 'Natural stone', when: '', work: ['Check joints and step edges after winter', 'Clear leaf buildup and rinse gently'] },
  { name: 'Lighting', when: '', work: ['Keep lenses clear of soil and leaves', 'Review timer settings when daylight hours change'] },
  { name: 'Railings', when: '', work: ['Check fasteners and handrails seasonally', 'Use cleaners suited to the finish'] },
  { name: 'Outdoor timber', when: '', work: ['Follow the finish manufacturer’s care instructions', 'Allow air to circulate under covers'] },
]

export function CarePlan() {
  return (
    <section id="care" className="bg-background">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.24em] text-primary">Property care</p>
            <h2 className="mt-4 font-display text-4xl font-medium tracking-[-0.03em] text-balance md:text-6xl">
              Care for the materials.
            </h2>
          </div>
          <p className="max-w-md leading-relaxed text-muted-foreground lg:col-span-5">
            Seasonal care depends on the material, finish and how exposed your property is. These are good places to start.
          </p>
        </div>

        <ol className="mt-16 grid border-t md:grid-cols-2 lg:grid-cols-4">
          {seasons.map((s) => (
            <li key={s.name} className="flex flex-col gap-6 border-b py-8 md:px-6 md:first:pl-0 lg:border-b-0 lg:border-l lg:first:border-l-0">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl font-medium tracking-tight">{s.name}</h3>
                <span className="text-xs text-muted-foreground">{s.when}</span>
              </div>
              <ul className="flex flex-col gap-3 text-sm leading-relaxed text-foreground/80">
                {s.work.map((w) => (
                  <li key={w} className="flex gap-3">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    {w}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
            Ask us about the upkeep for the materials you are considering.
          </p>
          <a href="#consult" className="inline-flex items-center rounded-sm border border-foreground px-5 py-3 text-sm font-medium transition-colors hover:bg-foreground hover:text-primary-foreground">
            Discuss your project
          </a>
        </div>
      </div>
    </section>
  )
}
