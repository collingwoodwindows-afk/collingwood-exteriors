import { services } from '@/lib/services'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
export function Services(){return <section id="services" className="trade-index"><div className="wrap folio"><p className="byline">Our disciplines</p><div className="section-head"><h2>Designed to<br/><em>work together.</em></h2><p>A stone entry, the lighting that guides you to it and the railing your hand comes to rest on. Plan the details together.</p></div><div className="trade-list">{services.map(s=><Link key={s.slug} href={`/services/${s.slug}`}><Image width={72} height={60} src={s.img.src} alt="" className="trade-thumb"/><span>{s.name}</span><ArrowUpRight aria-hidden="true" size={20}/></Link>)}</div></div></section>}
