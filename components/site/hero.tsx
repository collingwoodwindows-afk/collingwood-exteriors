import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
export { SiteHeader } from './site-header'

export function Hero() {
  return <section className="bay-scene" aria-labelledby="bay-title">
    <Image src="/work/porch-after-dark.webp" alt="Stone columns and front steps on a porch after dark" fill priority sizes="100vw" className="scene-photo" />
    <div className="scene-inner">
      <p className="scene-locator"><span aria-hidden="true">⌖</span> Southern Georgian Bay, Ontario</p>
      <div className="scene-body">
        <div className="scene-copy"><p className="scene-kicker">Custom exterior construction</p>
          <h1 id="bay-title">Custom stonework.<br/>Architectural lighting.<br/>Refined railings.</h1>
          <p className="scene-lede">For homes and cottages in Collingwood, The Blue Mountains and across southern Georgian Bay.</p>
          <a className="scene-button" href="#consult">Discuss your project <ArrowUpRight size={17} aria-hidden="true"/></a>
        </div>
      </div>
    </div>
  </section>
}
