'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, Phone } from 'lucide-react'
import { site } from '@/lib/site'

/**
 * Phones get no booking button in the header, so once the visitor is past the
 * opening screen a slim bar offers the two ways to get in touch. It stays out of
 * the way while they scroll down to read, comes back when they scroll up, and
 * steps aside while the consultation form, a closing call to action or the
 * footer is on screen.
 */
export function MobileCta() {
  const [past, setPast] = useState(false)
  const [blocked, setBlocked] = useState(false)

  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (Math.abs(y - lastY) < 8) return
      setPast(y > window.innerHeight * 0.75 && y < lastY)
      lastY = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    const visible = new Set<Element>()
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)
      setBlocked(visible.size > 0)
    })
    document.querySelectorAll('#consult, body > footer, .hb .foot').forEach((el) => io.observe(el))

    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  const show = past && !blocked

  return (
    <div className="mobile-cta md:hidden" data-show={show} aria-hidden={!show} inert={!show}>
      <a href={`tel:${site.tel}`} className="mobile-cta-call">
        <Phone className="size-4" aria-hidden="true" />
        Call
      </a>
      <a href="/#consult" className="mobile-cta-book">
        Book a site visit
        <ArrowRight className="size-4" aria-hidden="true" />
      </a>
    </div>
  )
}
