'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowRight, ArrowUpRight, Mail, Phone } from 'lucide-react'
import { site } from '@/lib/site'

const projectTypes = ['Stonework or patio', 'Deck or terrace', 'Timber structure', 'Railings or lighting', 'Fire feature', 'Outdoor table', 'Seasonal care', 'Multiple or not sure']

export function ConsultForm() {
  const [brief, setBrief] = useState('')
  const [review, setReview] = useState(false)
  const [copyStatus, setCopyStatus] = useState('')
  const [ready, setReady] = useState(false)
  const draftHeading = useRef<HTMLHeadingElement>(null)
  const nameInput = useRef<HTMLInputElement>(null)

  useEffect(() => setReady(true), [])

  useEffect(() => {
    if (review) draftHeading.current?.focus()
  }, [review])

  function prepareDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const fields = ['Name', 'Project town', 'Project type', 'Project details']
    setBrief(fields.map((label) => `${label}: ${String(form.get(label) ?? '').trim()}`).join('\n'))
    setCopyStatus('')
    setReview(true)
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief)
      setCopyStatus('Details copied. Paste them into an email to ' + site.email + '.')
    } catch {
      setCopyStatus('Select and copy the text below, then paste it into your email.')
    }
  }

  return (
    <section id="consult" aria-labelledby="consult-title">
      <div className="wrap folio consult-spread">
        <div className="consult-intro">
          <p className="field-label"><span aria-hidden="true" /> Site visits</p>
          <h2 id="consult-title" className="consult-title font-serif">Let&apos;s look at your property</h2>
          <p>Tell us what you want to build and where. If it&apos;s a fit, we&apos;ll arrange a site walk to discuss the work, materials and access before putting together a written proposal.</p>
          <div className="consult-contact">
            <a href={`tel:${site.tel}`}><Phone size={19} aria-hidden="true" />{site.phone}</a>
            <a href={`mailto:${site.email}`}><Mail size={19} aria-hidden="true" />{site.email}</a>
          </div>
        </div>
        <div className="consult-sheet">
          <form method="post" hidden={review} onSubmit={prepareDraft} className="inquiry-form">
            <div><h3 className="font-serif">Tell us about the project</h3><p>This prepares a draft you can send from your email app.</p></div>
            <div className="inquiry-fields">
              <label>Your name<input ref={nameInput} name="Name" autoComplete="name" maxLength={100} pattern=".*\S.*" required /></label>
              <label>Project town<input name="Project town" autoComplete="address-level2" maxLength={100} pattern=".*\S.*" required /></label>
              <label className="inquiry-wide">Type of work<select name="Project type" required defaultValue=""><option value="" disabled>Select a project type</option>{projectTypes.map((type) => <option key={type}>{type}</option>)}</select></label>
              <label className="inquiry-wide">What are you planning?<textarea name="Project details" rows={4} maxLength={1200} placeholder="A few details about the space, what you want to change, or your timing." required /></label>
            </div>
            <button type="submit" disabled={!ready} className="bay-action">Prepare email draft <ArrowRight size={18} aria-hidden="true" /></button>
            <noscript><p>To start a project without this form, call or email us directly.</p></noscript>
          </form>
          {review && (
            <div className="inquiry-review">
              <div><h3 ref={draftHeading} tabIndex={-1} className="font-serif">Your draft is ready</h3><p>Nothing has been sent yet. Open your email app to send the draft, or copy the details below.</p></div>
              <pre className="font-sans">{brief}</pre>
              <div className="inquiry-actions">
                <a className="bay-action" href={`mailto:${site.email}?subject=Site%20visit%20inquiry&body=${encodeURIComponent(brief)}`}>Open email app <ArrowUpRight size={18} aria-hidden="true" /></a>
                <button type="button" onClick={copyBrief} className="bay-link">Copy details</button>
                <button type="button" className="bay-link" onClick={() => { setReview(false); requestAnimationFrame(() => nameInput.current?.focus()) }}>Edit draft</button>
              </div>
              <p role="status">{copyStatus}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
