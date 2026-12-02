import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { caseStudies, getCaseStudy } from '@/lib/projects'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getCaseStudy((await params).slug)
  return { title: project?.title, description: project?.summary }
}

export default async function ProjectPage({ params }: Props) {
  const project = getCaseStudy((await params).slug)
  if (!project) notFound()

  return (
    <main>
      <section className="cover detail">
        <div className="cover-copy">
          <Link href="/#work" className="byline">← Project journal</Link>
          <h1>{project.title}</h1>
          <p className="cover-intro">{project.summary}</p>
          <Link href="/#consult" className="solid-link">Discuss your property ↗</Link>
        </div>
        <figure className="cover-photo">
          <Image src={project.cover.src} alt={project.cover.alt} fill priority sizes="(min-width:900px) 54vw,100vw" className="object-cover" />
        </figure>
      </section>
      {project.detail && (
        <section className="wrap folio">
          <h2 className="mb-6 font-display text-3xl">A closer look</h2>
          <Image src={project.detail.src} alt={project.detail.alt} width={1000} height={700} className="h-auto w-full max-w-3xl" />
        </section>
      )}
    </main>
  )
}
