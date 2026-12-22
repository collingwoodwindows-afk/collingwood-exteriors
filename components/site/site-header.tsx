'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, Phone, X } from 'lucide-react'

import { nav } from '@/lib/site'
import { Wordmark } from './wordmark'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const solid = scrolled || open
  const pathname = usePathname() ?? '/'
  const isCurrent = (href: string) => !href.includes('#') && pathname.startsWith(href)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 text-primary-foreground transition-[background-color,border-color,backdrop-filter] duration-300 ${
        solid ? 'border-b border-primary-foreground/10 bg-foreground/90 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 transition-[padding] duration-300 md:px-10 ${
          scrolled ? 'py-3.5' : 'py-6'
        }`}
      >
        <a href="/" className="flex flex-col leading-none" onClick={() => setOpen(false)}>
          <Wordmark sub={false} />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-9 text-sm lg:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              aria-current={isCurrent(n.href) ? 'page' : undefined}
              className="nav-link text-primary-foreground/75 transition-colors hover:text-primary-foreground aria-[current=page]:text-primary-foreground"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+17052206574"
            className="hidden items-center gap-2 text-sm text-primary-foreground/75 transition-colors hover:text-primary-foreground lg:flex"
          >
            <Phone className="size-4" aria-hidden="true" />
            (705) 220-6574
          </a>
          <a
            href="/#consult"
            className="hidden rounded-sm bg-primary-foreground px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent sm:inline-block"
          >
            Book a site visit
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex size-10 items-center justify-center rounded-sm border border-primary-foreground/20 lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="h-[calc(100svh-4.5rem)] overflow-y-auto border-t border-primary-foreground/10 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col px-5 py-6">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                aria-current={isCurrent(n.href) ? 'page' : undefined}
                className="border-b border-primary-foreground/10 py-5 font-display text-3xl font-medium tracking-tight aria-[current=page]:text-accent"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-3 px-5 pb-10">
            <a
              href="/#consult"
              onClick={() => setOpen(false)}
              className="rounded-sm bg-accent px-5 py-4 text-center text-sm font-medium text-foreground"
            >
              Book a site visit
            </a>
            <a href="tel:+17052206574" className="rounded-sm border border-primary-foreground/20 px-5 py-4 text-center text-sm">
              Call (705) 220-6574
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
