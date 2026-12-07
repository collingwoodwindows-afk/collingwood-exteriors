import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="bg-foreground text-primary-foreground">
      <div className="wrap folio journal-index-heading">
        <p className="scene-kicker">Collingwood Exteriors</p>
        <h1 className="mt-5 text-5xl font-medium tracking-tight md:text-7xl">Page not found.</h1>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link href="/" className="scene-button !mt-0">Return home</Link>
          <Link href="/projects/" className="plain-link">Browse the project journal</Link>
        </div>
      </div>
    </main>
  )
}
