import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { site } from '@/lib/site'
import { services } from '@/lib/services'
import { Wordmark } from './wordmark'

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 border-b border-primary-foreground/10 px-5 py-16 md:flex-row md:items-end md:justify-between md:px-10 md:py-24">
        <p className="max-w-3xl font-display text-4xl font-medium tracking-[-0.03em] text-balance md:text-7xl">Built once. Built to stay.</p>
        <Link
          href="/#consult"
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-sm bg-accent px-5 py-3 text-sm font-medium text-foreground transition-opacity hover:opacity-90 md:self-auto"
        >
          Book a site visit
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12 md:px-10">
        <div className="flex flex-col gap-6 md:col-span-4">
          <Wordmark />
          <p className="max-w-sm leading-relaxed text-primary-foreground/70">
            Stone, water, light and timber for properties across southern Georgian Bay.
          </p>
          <div className="flex flex-col gap-1">
            <a href={`tel:${site.tel}`} className="font-display text-xl tracking-tight hover:text-accent">
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="text-sm text-primary-foreground/70 hover:text-accent">
              {site.email}
            </a>
          </div>
        </div>
        <nav aria-label="Services" className="md:col-span-3">
          <p className="text-xs uppercase tracking-[0.2em] text-accent">Services</p>
          <ul className="mt-4 flex flex-col gap-2 text-sm text-primary-foreground/75">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-primary-foreground">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company" className="md:col-span-2">
          <p className="text-xs uppercase tracking-[0.2em] text-accent">Company</p>
          <ul className="mt-4 flex flex-col gap-2 text-sm text-primary-foreground/75">
            <li><Link href="/about" className="hover:text-primary-foreground">About the crew</Link></li>
            <li><Link href="/#work" className="hover:text-primary-foreground">Case studies</Link></li>
            <li><Link href="/#care" className="hover:text-primary-foreground">Property care</Link></li>
            <li><Link href="/#consult" className="hover:text-primary-foreground">Book a visit</Link></li>
          </ul>
        </nav>
        <div className="md:col-span-3">
          <p className="text-xs uppercase tracking-[0.2em] text-accent">Where we work</p>
          <ul className="mt-4 flex flex-wrap gap-2 text-sm text-primary-foreground/75">
            {site.towns.map((t) => (
              <li key={t} className="rounded-full border border-primary-foreground/15 px-3 py-1">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-primary-foreground/50 md:flex-row md:justify-between md:px-10">
          <p>Fully insured · WSIB covered · Free site visits within an hour of Collingwood</p>
          <p>
            {'© '}
            {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  )
}
