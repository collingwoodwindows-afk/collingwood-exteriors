'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react'
import { nav } from '@/lib/site'
import { Wordmark } from './wordmark'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const currentPage = (href: string) => href.replace(/\/$/, '') === pathname.replace(/\/$/, '') ? 'page' as const : undefined

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    const background = Array.from(document.querySelectorAll<HTMLElement>('main, .site-footer, .skip-link')).filter((element) => !element.inert)
    const desktop = window.matchMedia('(min-width: 901px)')
    const onResize = () => { if (desktop.matches) setOpen(false) }
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    background.forEach((element) => { element.inert = true })
    document.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    document.body.style.overflow = 'hidden'
    return () => {
      background.forEach((element) => { element.inert = false })
      document.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  const closeMenu = () => setOpen(false)
  const isHome = pathname === '/'

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}${isHome ? ' site-header--home' : ''}`}>
      <div className="site-header-inner">
        <Link href="/" className="site-wordmark" aria-label="Collingwood Exteriors home" onClick={closeMenu}>
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="site-navigation">
          {nav.map((item) => <Link key={item.href} href={item.href} aria-current={currentPage(item.href)}>{item.label}</Link>)}
        </nav>
        <div className="site-header-actions">
          <a href="tel:+17052206574" className="site-phone"><Phone aria-hidden="true" /> <span>(705) 220-6574</span></a>
          <Link href="/#consult" className="site-cta">Arrange a site visit</Link>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="menu-toggle"
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" className="mobile-menu">
          <p className="field-label"><span aria-hidden="true" /> Collingwood Exteriors</p>
          <nav aria-label="Mobile navigation">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} aria-current={currentPage(item.href)} onClick={closeMenu}>
                {item.label}<ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            ))}
          </nav>
          <div className="mobile-menu-actions">
            <Link href="/#consult" className="mobile-menu-cta" onClick={closeMenu}>Arrange a site visit <span>↗</span></Link>
            <a href="tel:+17052206574" onClick={closeMenu}>Call (705) 220-6574</a>
          </div>
        </div>
      )}
    </header>
  )
}
