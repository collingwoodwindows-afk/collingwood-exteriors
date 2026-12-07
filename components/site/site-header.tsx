'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, Phone, X } from 'lucide-react'
import { nav } from '@/lib/site'
import { Wordmark } from './wordmark'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  const closeMenu = () => setOpen(false)
  const overCover = pathname === '/' && !scrolled && !open

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}${overCover ? ' is-over-cover' : ''}`}>
      <div className="site-header-inner">
        <Link href="/" className="site-wordmark" aria-label="Collingwood Exteriors home" onClick={closeMenu}>
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="site-navigation">
          {nav.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
        <div className="site-header-actions">
          <a href="tel:+17052206574" className="site-phone"><Phone aria-hidden="true" /> <span>(705) 220-6574</span></a>
          <Link href="/#consult" className="site-cta">Arrange a site visit</Link>
          <button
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
          <nav aria-label="Mobile navigation">
            {nav.map((item) => <Link key={item.href} href={item.href} onClick={closeMenu}>{item.label}</Link>)}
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
