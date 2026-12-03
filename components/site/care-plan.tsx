const seasons = [
  {
    name: 'Spring opening',
    when: 'April – May',
    work: ['Frost-heave check on every patio and step', 'Reset and re-sand lifted stone', 'Flush drains and test outlets', 'Re-aim lighting after the winter'],
  },
  {
    name: 'Summer',
    when: 'June – August',
    work: ['Joint and weed upkeep', 'Re-oil timber tables and rail caps', 'Dock and stair inspection', 'Tighten cable rails'],
  },
  {
    name: 'Fall closing',
    when: 'Sept – Nov',
    work: ['Clear drains and catch basins', 'Store or cover outdoor furniture', 'Lighting timers to winter hours', 'Pre-winter walk of the property'],
  },
  {
    name: 'Winter watch',
    when: 'Dec – March',
    work: ['Visits while you are away', 'Ice and drainage check after thaws', 'Photo report after each visit', 'Planning next season with you'],
  },
]

export function CarePlan() {
  return (
    <section id="care" className="bg-background">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.24em] text-primary">Property care</p>
            <h2 className="mt-4 font-display text-4xl font-medium tracking-[-0.03em] text-balance md:text-6xl">
              We built it. We look after it.
            </h2>
          </div>
          <p className="max-w-md leading-relaxed text-muted-foreground lg:col-span-5">
            One yearly plan for clients whose work we have done. The crew that laid your stone comes back every season, and you get a photo report after every visit.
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
            Limited each year so the same crew can do every visit. Priced by property after a site walk.
          </p>
          <a href="#consult" className="inline-flex items-center rounded-sm border border-foreground px-5 py-3 text-sm font-medium transition-colors hover:bg-foreground hover:text-primary-foreground">
            Ask about the care plan
          </a>
        </div>
      </div>
    </section>
  )
}
