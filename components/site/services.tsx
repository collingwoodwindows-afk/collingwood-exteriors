import { services } from '@/lib/services'
import { servicePages } from '@/lib/service-pages'
import Link from 'next/link'
import { ProjectPhoto as Image } from '@/components/site/project-photo'
import { ArrowUpRight } from 'lucide-react'
export function Services(){return <section id="services" className="trade-index"><div className="wrap folio"><p className="eyebrow">Our disciplines</p><div className="section-head"><h2>One property.<br/><em>One crew.</em></h2><p>From the grade beneath a patio to the light across it, we plan the trades together.</p></div><div className="trade-list">{services.map(s=><Link key={s.slug} href={`/services/${s.slug}`}><span className="trade-pic"><Image width={320} height={240} sizes="180px" src={s.img.src} alt="" className="trade-thumb"/></span><span className="trade-name">{s.name}<small>{servicePages[s.slug]?.facts[0]}</small></span><ArrowUpRight aria-hidden="true" size={20}/></Link>)}<a href="#consult" className="trade-ask"><span className="trade-ask-mark" aria-hidden="true">?</span><span><small>Not sure where to start?</small>Walk the site with us</span><ArrowUpRight aria-hidden="true" size={20}/></a></div></div></section>}
