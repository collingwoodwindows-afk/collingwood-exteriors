import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="not-found">
      <div className="wrap">
        <p className="scene-kicker">Collingwood Exteriors · Southern Georgian Bay</p>
        <h1>We can’t find that place.</h1>
        <p>The address may have changed. Head back to the homepage or browse the project journal to find your way.</p>
        <div className="not-found-actions">
          <Link href="/" className="scene-button"><ArrowLeft aria-hidden="true" /> Back to the homepage</Link>
          <Link href="/projects/" className="plain-link">Browse the project journal <ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </div>
    </main>
  )
}
