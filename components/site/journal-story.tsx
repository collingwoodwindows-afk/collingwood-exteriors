import { ProjectPhoto } from '@/components/site/project-photo'
import { Lightbox } from '@/components/site/lightbox'
import sizes from '@/lib/work-sizes.json'
import type { Story, StoryChapter, StoryPhoto } from '@/lib/stories'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import './harvest-blog.css'

/*
 * A project journal entry laid out like the Harvest Table blog: hero with an
 * overlapping title panel, a strip of stages linking to each chapter, photos
 * floated beside the text, a dark feature band, project notes and a closing
 * call to action. Uses the blog's stylesheet (harvest-blog.css).
 */

const dims = sizes as unknown as Record<string, [number, number]>

function Img({ p, sizes = '(min-width: 1100px) 400px, 100vw', priority, eager }: { p: StoryPhoto; sizes?: string; priority?: boolean; eager?: boolean }) {
  const [w, h] = dims[p.src] ?? [1600, 1200]
  return <ProjectPhoto src={p.src} alt={p.alt} width={w} height={h} sizes={sizes} priority={priority} loading={eager ? 'eager' : undefined} />
}

function Fig({ p, className, sizes }: { p: StoryPhoto; className?: string; sizes?: string }) {
  return (
    <figure className={className} data-full={p.src}>
      <Img p={p} sizes={sizes} />
      {p.caption && <figcaption>{p.caption}</figcaption>}
    </figure>
  )
}

const third = '(min-width: 1100px) 300px, 50vw'
const half = '(min-width: 1100px) 450px, 50vw'
const wide = '(min-width: 1100px) 900px, 100vw'

// A photo floats beside the text only when there is enough text to sit beside it;
// otherwise it goes under the text, so short chapters don't leave a blank column.
function floats(c: StoryChapter) {
  if (!c.float) return false
  const [w, h] = dims[c.float.src] ?? [4, 3]
  const chars = c.paras.join(' ').length
  return h > w ? chars >= 600 : chars >= 280
}

function Chapter({ c }: { c: StoryChapter }) {
  const [first, ...rest] = c.paras
  const beside = floats(c)
  return (
    <section id={c.id}>
      <h2>{c.title}</h2>
      {c.float && beside && <Fig p={c.float} className={c.floatSide === 'left' ? 'fl sm' : 'fr'} />}
      <p className={c.lead ? 'lead' : undefined}>{first}</p>
      {rest.map((t) => <p key={t}>{t}</p>)}
      {c.float && !beside && <Fig p={c.float} className="inline" sizes="(min-width: 760px) 680px, 100vw" />}
      {c.quote && <blockquote>{c.quote}</blockquote>}
      {c.wide && <Fig p={c.wide} className="wide" sizes={wide} />}
      {c.grid && c.grid.length > 0 && (
        <div className={`grid${c.grid.length === 2 ? ' two' : ''}${c.gridLandscape ? ' land' : ''}`}>
          {c.grid.map((p) => <Fig key={p.src + p.caption} p={p} sizes={c.grid!.length === 2 ? half : third} />)}
        </div>
      )}
      {c.notes && (
        <div className="spec">
          <h3>Project notes</h3>
          <dl>
            {c.notes.map(([k, v]) => (
              <div key={k} style={{ display: 'contents' }}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>
      )}
    </section>
  )
}

export function JournalStory({ s }: { s: Story }) {
  const before = s.chapters.slice(0, s.bandAfter)
  const after = s.chapters.slice(s.bandAfter)
  return (
    <Lightbox>
      <div className="hb hb-stone">
        <header className="hero">
          <div className="hero-photo"><Img p={s.cover} sizes="100vw" priority /></div>
          <div className="title"><div>
            <h1>{s.title}</h1>
            <p className="dek">{s.dek}</p>
            <p className="by"><b>{s.byline}</b>{s.dateline && <><br />{s.dateline}</>}</p>
          </div></div>
        </header>

        <main id="main-content" tabIndex={-1}>
          <nav className="stages" aria-label="The project, stage by stage">
            <ol style={{ gridTemplateColumns: `repeat(${Math.max(s.stages.length, 4)}, minmax(0, 1fr))` }}>
              {s.stages.map((st) => (
                <li key={st.href}>
                  <a href={st.href}><Img p={{ ...st.photo, alt: '' }} sizes="(min-width: 760px) 200px, 120px" eager /><span>{st.label}</span><small>{st.sub}</small></a>
                </li>
              ))}
            </ol>
          </nav>

          <article>
            <div className="col">
              {before.map((c) => <Chapter key={c.title} c={c} />)}

              {s.band && (
                <section id={s.band.id} className="band">
                  <div className="col keep">
                    <div>
                      <h2>{s.band.title}</h2>
                      {s.band.paras.map((t) => <p key={t}>{t}</p>)}
                      <ul>
                        {s.band.list.map(([b, t]) => <li key={b}><b>{b}</b>{t}</li>)}
                      </ul>
                    </div>
                    <Fig p={s.band.photo} sizes={half} />
                  </div>
                </section>
              )}

              {after.map((c) => <Chapter key={c.title} c={c} />)}
            </div>
          </article>

          {s.closing && (
            <div className="close">
              <q>{s.closing.text}</q>
              {s.closing.by && <p>{s.closing.by}</p>}
            </div>
          )}

          <div className="foot">
            <div className="col">
              <div>
                <h2>{s.foot.title}</h2>
                <p>{s.foot.body}</p>
                <Link href="/#consult" className="scene-button">Book a site visit <ArrowUpRight size={17} aria-hidden="true" /></Link>
              </div>
              <div className="tags">{s.foot.tags.map((t, i) => <span key={t}>{i > 0 && <br />}{t}</span>)}</div>
            </div>
          </div>
        </main>
      </div>
    </Lightbox>
  )
}
