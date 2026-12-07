import type { Metadata } from 'next'
import { ProjectPhoto as Image } from '@/components/site/project-photo'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { caseStudies, getCaseStudy } from '@/lib/projects'
import { HarvestStory } from '@/components/site/harvest-story'
import { JournalStory } from '@/components/site/journal-story'
import { stories } from '@/lib/stories'

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const c = getCaseStudy(slug)
  if (!c) return {}
  return {
    title: `${c.title}, ${c.place}`,
    openGraph: { title: `${c.title} | Collingwood Exteriors`, description: c.summary, images: [c.cover.src] },
    description: c.summary,
  }
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const c = getCaseStudy(slug)
  if (!c) notFound()

  if (c.slug === 'oak-trestle-table') return <HarvestStory />
  if (stories[c.slug]) return <JournalStory s={stories[c.slug]} />

  const archiveCover = c.slug === 'stone-porch'
  const index = caseStudies.findIndex((x) => x.slug === c.slug)
  const next = caseStudies[(index + 1) % caseStudies.length]

  return (
    <>
      <main id="main-content" tabIndex={-1}>
        <section className={archiveCover ? "archive-project-cover bg-foreground text-primary-foreground" : "relative isolate flex min-h-[85svh] flex-col justify-end overflow-hidden bg-foreground text-primary-foreground"}>
          {!archiveCover && (
            <>
              <Image src={c.cover.src} alt={c.cover.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-foreground via-foreground/50 to-foreground/30" aria-hidden="true" />
            </>
          )}
          <div className="reveal mx-auto w-full max-w-7xl px-5 pt-40 pb-14 md:px-10 md:pb-20">
            <Link href="/projects/" className="inline-flex items-center gap-2 text-sm text-primary-foreground/75 hover:text-primary-foreground">
              <ArrowLeft className="size-4" aria-hidden="true" />
              Project journal
            </Link>
            <p className="mt-10 text-xs uppercase tracking-[0.24em] text-accent">{c.trades.join(' · ')}</p>
            <h1 className="mt-5 max-w-4xl font-display text-5xl font-medium leading-[0.95] tracking-[-0.035em] text-balance md:text-7xl">
              {c.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">{c.summary}</p>
            {c.byline && <p className="mt-6 text-sm text-primary-foreground/70">{c.byline}</p>}
          </div>
          {archiveCover && (
            <figure className="archive-project-photo">
              <Image src={c.cover.src} alt={c.cover.alt} width={640} height={480} priority className="h-auto w-full" />
              <figcaption className="mt-3 text-sm text-primary-foreground/70">Finished porch, from the project archive</figcaption>
            </figure>
          )}
        </section>

        <section className="border-b">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 px-5 md:grid-cols-4 md:px-10">
            {[
              { label: 'Location', value: c.place },
              { label: 'Completed', value: c.year },
              { label: 'Duration', value: c.duration },
              { label: 'Phases', value: `${c.phases.length} phases` },
            ].filter((f) => f.value).map((f) => (
              <div key={f.label} className="flex flex-col gap-1 border-r py-7 pr-4 last:border-r-0 md:px-6 md:first:pl-0">
                <dt className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{f.label}</dt>
                <dd className="font-display text-xl tracking-tight">{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:grid-cols-2 md:gap-20 md:px-10 md:py-32">
          <div className="flex flex-col gap-5">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">The brief</p>
            <p className="font-display text-2xl leading-snug tracking-[-0.015em] text-pretty md:text-3xl">{c.brief}</p>
          </div>
          <div className="flex flex-col gap-5 md:pt-10">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">What made it hard</p>
            <p className="text-lg leading-relaxed text-muted-foreground text-pretty">{c.challenge}</p>
          </div>
        </section>

        <section className="border-t bg-card" aria-labelledby="process-title">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <div className="flex flex-col gap-8 lg:sticky lg:top-12">
                <div className="flex flex-col gap-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">The process</p>
                  <h2 id="process-title" className="font-display text-4xl font-medium tracking-[-0.03em] md:text-5xl">
                    How it was built
                  </h2>
                </div>
                <ol className="flex flex-col border-l">
                  {c.phases.map((ph, i) => (
                    <li key={ph.name}>
                      <a href={`#phase-${i + 1}`} className="flex flex-col gap-0.5 py-3 pl-5 text-sm hover:text-primary">
                        <span className="font-medium">
                          {i + 1}. {ph.name}
                        </span>
                        <span className="text-xs text-muted-foreground">{ph.duration}</span>
                      </a>
                    </li>
                  ))}
                  <li><a href="#result" className="block py-3 pl-5 text-sm font-medium">See the finished work</a></li>
                </ol>
              </div>
            </aside>

            <ol className="flex flex-col gap-20 lg:col-span-8">
              {c.phases.map((ph, i) => (
                <li key={ph.name} id={`phase-${i + 1}`} className="flex scroll-mt-24 flex-col gap-6 border-t pt-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl font-medium tracking-[-0.02em] md:text-3xl">
                      <span className="mr-3 text-muted-foreground">{i + 1}</span>
                      {ph.name}
                    </h3>
                    <span className="shrink-0 text-sm text-muted-foreground">{ph.duration}</span>
                  </div>
                  <div className={ph.photos.length > 1 ? 'grid gap-3 sm:grid-cols-2' : ''}>
                    {ph.photos.map((photo) => (
                      <figure key={photo.src} className="mb-2">
                        <a href={photo.src} className="relative block aspect-[4/3] overflow-hidden bg-background" aria-label={'View full image: ' + photo.alt}>
                          <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-contain" />
                        </a>
                        <figcaption className="mt-2 text-sm text-muted-foreground">{photo.alt}</figcaption>
                      </figure>
                    ))}
                  </div>
                  {ph.portrait && (
                    <div className="flex items-center gap-5">
                      <div className="relative size-20 shrink-0 overflow-hidden rounded-full bg-background md:size-24">
                        <Image src={ph.portrait.src} alt={ph.portrait.alt} fill sizes="96px" className="object-cover object-[50%_30%]" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="font-display text-xl tracking-tight">{ph.portrait.name}</span>
                        <span className="text-sm text-muted-foreground">{ph.portrait.role}</span>
                      </div>
                    </div>
                  )}
                  <div className={ph.points.length ? "grid gap-6 md:grid-cols-5" : ""}>
                    <div className="flex max-w-prose flex-col gap-4 md:col-span-3">
                      {(Array.isArray(ph.body) ? ph.body : [ph.body]).map((para) => (
                        <p key={para} className="leading-relaxed text-pretty">{para}</p>
                      ))}
                      {ph.quote && (
                        <blockquote className="my-2 border-l-2 border-accent pl-5 font-display text-xl leading-snug tracking-[-0.015em] text-pretty md:text-2xl">
                          {ph.quote}
                        </blockquote>
                      )}
                    </div>
                    {ph.points.length > 0 && <div className="flex flex-col gap-3 md:col-span-2">
                      {ph.pointsTitle && <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{ph.pointsTitle}</p>}
                      <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                        {ph.points.map((pt) => (
                          <li key={pt} className="border-b pb-2">
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-4">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Specification</p>
            <h2 className="font-display text-4xl font-medium tracking-[-0.03em]">What went in</h2>
          </div>
          <dl className="grid border-t sm:grid-cols-2 lg:col-span-8">
            {c.specs.map((s) => (
              <div key={s.label} className="flex flex-col gap-1 border-b py-5 sm:pr-8">
                <dt className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{s.label}</dt>
                <dd className="text-base">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="result" className="scroll-mt-24 bg-foreground text-primary-foreground">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-2 lg:gap-20">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src={c.outcomePhoto.src} alt={c.outcomePhoto.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col gap-6">
              <p className="text-xs uppercase tracking-[0.22em] text-accent">The result</p>
              <p className="font-display text-3xl leading-snug tracking-[-0.02em] text-pretty md:text-4xl">{c.outcome}</p>
              <Link
                href="/#consult"
                className="mt-4 inline-flex items-center gap-2 self-start bg-accent px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-primary-foreground"
              >
                Talk to us about your property
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {(c.gallery?.length || c.closing) && (
          <section className="mx-auto flex max-w-7xl flex-col gap-16 px-5 py-24 md:px-10 md:py-32">
            {c.gallery && c.gallery.length > 0 && (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {c.gallery.map((photo) => (
                  <figure key={photo.src}>
                    <a href={photo.src} className="relative block aspect-[4/3] overflow-hidden bg-card" aria-label={'View full image: ' + photo.alt}>
                      <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    </a>
                    <figcaption className="mt-2 text-sm text-muted-foreground">{photo.alt}</figcaption>
                  </figure>
                ))}
              </div>
            )}
            {c.closing && (
              <blockquote className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
                <p className="font-display text-3xl leading-snug tracking-[-0.02em] text-balance md:text-4xl">&ldquo;{c.closing.text}&rdquo;</p>
                <footer className="text-xs uppercase tracking-[0.22em] text-muted-foreground">{c.closing.by}</footer>
              </blockquote>
            )}
          </section>
        )}

        <Link href={`/projects/${next.slug}`} className="group block border-t">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-16 md:px-10">
            <div className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Next from the journal</span>
              <span className="font-display text-3xl font-medium tracking-[-0.025em] transition-colors group-hover:text-primary md:text-5xl">
                {next.title}
              </span>
            </div>
            <ArrowRight className="size-8 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </div>
        </Link>
      </main>
    </>
  )
}
