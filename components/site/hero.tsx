import Image from 'next/image'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
export { SiteHeader } from './site-header'

export function Hero() {
  return <section className="bay-scene" aria-labelledby="bay-title">
    <Image src="/work/hero-dusk.png" alt="A lit stone terrace steps down toward Georgian Bay beneath tall pines at dusk" fill priority sizes="100vw" className="scene-photo" />
    <div className="scene-inner">
      <p className="scene-locator"><span aria-hidden="true">⌖</span> Southern Georgian Bay, Ontario</p>
      <div className="scene-body">
        <div className="scene-copy"><p className="scene-kicker">Residential landscape construction</p>
          <h1 id="bay-title">Hand-cut stone.<br/>Custom timber.</h1>
          <p className="scene-lede">Patios, decks and outdoor gathering spaces. Built by one crew in Collingwood and the Blue Mountains.</p>
          <a className="scene-button" href="#work">View the projects <ArrowDown size={17} aria-hidden="true"/></a>
        </div>
        <a className="scene-detail" href="/projects/oak-trestle-table/"><Image src="/work/harvest-joinery.webp" alt="Framing square against a timber table base" width={112} height={90}/><span><small>In the workshop</small><strong>The Harvest Table</strong></span><ArrowUpRight size={18} aria-hidden="true"/></a>
      </div>
    </div>
  </section>
}
