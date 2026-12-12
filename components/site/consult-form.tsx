'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

const scopes = [
  'Flagstone patio or walk',
  'Stone steps or porch',
  'Railings',
  'Landscape lighting',
  'Fire feature',
  'Custom deck or terrace',
  'Custom outdoor table',
  'Seasonal care',
  'Something else',
]
const sizes = ['Under 20 m²', '20 to 60 m²', 'Over 60 m²', 'Not sure yet']
const timelines = ['This season', 'Next spring', 'Within a year', 'Just planning']
const budgets = ['Under $10,000', '$10,000 to $25,000', '$25,000 to $50,000', 'Over $50,000', 'Rather discuss it']
const stepNames = ['Scope', 'Size & timing', 'Your details']

type Data = {
  scope: string[]
  size: string
  budget: string
  timeline: string
  name: string
  email: string
  phone: string
  location: string
  notes: string
}

const empty: Data = { scope: [], size: '', budget: '', timeline: '', name: '', email: '', phone: '', location: '', notes: '' }

export function ConsultForm() {
  const [step, setStep] = useState(0)
  const [data, setData] = useState<Data>(empty)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState('')
  const [copyStatus, setCopyStatus] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const opened = useRef(Date.now())
  const card = useRef<HTMLDivElement>(null)
  const stepBody = useRef<HTMLDivElement>(null)
  const moved = useRef(false)

  // After Continue / Back, bring the card into view and move focus to the new step,
  // so keyboard and screen reader users land on the question they now need to answer.
  useEffect(() => {
    if (!moved.current) return
    const top = card.current?.getBoundingClientRect().top ?? 0
    if (top < 80) card.current?.scrollIntoView({ block: 'start' })
    stepBody.current?.focus({ preventScroll: true })
  }, [step, ready])
  const brief = [
    'Name: ' + data.name.trim(),
    'Email: ' + data.email.trim(),
    data.phone.trim() && 'Phone: ' + data.phone.trim(),
    'Project location: ' + data.location.trim(),
    'Scope: ' + data.scope.join(', '),
    'Approximate size: ' + data.size,
    'Timing: ' + data.timeline,
    data.budget && 'Budget: ' + data.budget,
    data.notes.trim() && '\n' + data.notes.trim(),
  ].filter(Boolean).join('\n')

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief)
      setCopyStatus('Brief copied. Paste it into an email to ' + site.email + '.')
    } catch {
      setCopyStatus('Select and copy the brief below, then paste it into your email.')
    }
  }

  const set = <K extends keyof Data>(k: K, v: Data[K]) => {
    setData((d) => ({ ...d, [k]: v }))
    setError('')
  }

  const next = () => {
    if (step === 0 && !data.scope.length) return setError('Pick at least one type of work.')
    if (step === 1 && (!data.size || !data.timeline)) return setError('Choose a rough size and a timeline.')
    setError('')
    moved.current = true
    setStep((s) => s + 1)
  }

  // With a CrewDocket form id, the inquiry goes straight into CrewDocket Leads.
  // Without one, or if that fails, the visitor gets the email draft as before.
  async function sendToCrewDocket(): Promise<boolean> {
    if (!site.crewdocketForm) return false
    try {
      const r = await fetch('https://us-central1-crewdocket.cloudfunctions.net/leadSubmit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form: site.crewdocketForm,
          name: data.name.trim(),
          email: data.email.trim(),
          phone: data.phone.trim(),
          address: data.location.trim(),
          services: data.scope,
          message: ['Size: ' + data.size, 'Timing: ' + data.timeline, data.budget && 'Budget: ' + data.budget, data.notes.trim(), 'From collingwoodexteriors consultation form']
            .filter(Boolean)
            .join('\n'),
          website: '',
          elapsedMs: Date.now() - opened.current,
        }),
      })
      const j = await r.json().catch(() => ({}))
      return r.ok && j.ok === true
    } catch {
      return false
    }
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (step < 2) return next()
    if (!data.name.trim() || !/^\S+@\S+\.\S+$/.test(data.email) || !data.location.trim())
      return setError('Add your name, a valid email and the project town or area.')
    if (sending) return
    setSending(true)
    const ok = await sendToCrewDocket()
    setSending(false)
    setSent(ok)
    moved.current = true
    setReady(true)
  }

  return (
    <section id="consult" className="border-t bg-primary text-primary-foreground">
      <div className="wrap grid gap-12 section-y md:grid-cols-12">
        <div className="flex flex-col gap-10 md:col-span-5">
          <div className="flex flex-col gap-4">
            <p className="eyebrow eyebrow-dark">Consultation</p>
            <h2 className="display">
              Walk the property with us.
            </h2>
            <p className="max-w-sm leading-relaxed text-primary-foreground/80">
              Three short steps. Send us your brief to start the conversation.
            </p>
          </div>

          <div className="flex flex-col">
            <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/60">What happens next</p>
            <ol className="mt-4 flex flex-col border-t border-primary-foreground/15">
              {[
                ['Site walk', 'Walk the site together and review priorities, access and existing conditions.'],
                ['Written proposal', 'Review the scope, materials and estimate before deciding.'],
                ['Schedule the work', 'Once the scope is agreed, confirm timing and how the work will be staged.'],
              ].map(([title, body]) => (
                <li key={title} className="flex flex-col gap-1 border-b border-primary-foreground/15 py-4">
                  <span className="font-display text-lg font-medium tracking-tight">{title}</span>
                  <span className="text-sm leading-relaxed text-primary-foreground/70">{body}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col gap-1 text-sm text-primary-foreground/70">
            <span>Prefer to talk?</span>
            <a
              href="tel:+17052206574"
              className="font-display text-2xl tracking-tight text-primary-foreground transition-colors hover:text-accent"
            >
              (705) 220-6574
            </a>
            <a href="mailto:cullencontracting@gmail.com" className="transition-colors hover:text-accent">
              cullencontracting@gmail.com
            </a>
          </div>
        </div>

        <div ref={card} className="scroll-mt-24 rounded-md bg-card p-5 text-foreground shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)] md:col-span-7 md:self-start md:p-8">
          {ready ? (
            <div ref={stepBody} tabIndex={-1} className="step-in flex flex-col items-start gap-4 py-6 outline-none" role="status">
              <span className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Check className="size-5" aria-hidden="true" />
              </span>
              <h3 className="font-serif text-3xl tracking-tight">Thank you, {data.name.trim().split(/\s+/)[0]}.</h3>
              {sent ? (
                <p className="leading-relaxed text-muted-foreground">
                  We have your request. We will be in touch at {data.email.trim()} to set a time to walk the property.
                </p>
              ) : (
                <p className="leading-relaxed text-muted-foreground">
                  Your brief is ready to email to {site.email}.
                </p>
              )}
              {!sent && (
              <div className="flex flex-wrap items-center gap-4">
                <a className="solid-link" href={'mailto:' + site.email + '?subject=Site%20visit%20request&body=' + encodeURIComponent(brief)}>Open email draft ↗</a>
                <button type="button" onClick={copyBrief} className="text-sm font-medium underline underline-offset-4">Copy project brief</button>
              </div>
              )}
              {!sent && <p role="status" className="text-sm text-muted-foreground">{copyStatus}</p>}
              <details className="w-full border-t pt-3">
                <summary className="cursor-pointer text-sm">Preview your brief</summary>
                <pre className="mt-3 whitespace-pre-wrap break-words font-sans text-sm">{brief}</pre>
              </details>
              <button
                onClick={() => {
                  setData(empty)
                  setStep(0)
                  setReady(false)
                  setSent(false)
                  setCopyStatus('')
                  opened.current = Date.now()
                }}
                className="text-sm underline underline-offset-4"
              >
                Start another request
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="flex flex-col gap-8">
              <ol className="grid grid-cols-3 gap-2" aria-label="Progress">
                {stepNames.map((n, i) => (
                  <li key={n} className="flex flex-col gap-2" aria-current={i === step ? 'step' : undefined}>
                    <span className={cn('h-1 rounded-full', i <= step ? 'bg-primary' : 'bg-border')} />
                    <span className={cn('text-xs', i === step ? 'text-foreground' : 'text-muted-foreground')}>
                      {i + 1}. {n}
                    </span>
                  </li>
                ))}
              </ol>

              <div key={step} ref={stepBody} tabIndex={-1} className="step-in outline-none">
              {step === 0 && (
                <fieldset className="flex flex-col gap-4">
                  <legend className="mb-4 font-serif text-2xl tracking-tight">What are you thinking about?</legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {scopes.map((s) => {
                      const on = data.scope.includes(s)
                      return (
                        <label
                          key={s}
                          className={cn(
                            'flex cursor-pointer items-center gap-3 rounded-md border px-4 py-3.5 text-sm transition-colors',
                            on ? 'border-primary bg-primary/5' : 'hover:border-foreground',
                            scopes.length % 2 === 1 && s === scopes[scopes.length - 1] && 'sm:col-span-2',
                          )}
                        >
                          <input
                            type="checkbox"
                            checked={on}
                            onChange={() => set('scope', on ? data.scope.filter((x) => x !== s) : [...data.scope, s])}
                            className="size-4 accent-[var(--primary)]"
                          />
                          {s}
                        </label>
                      )
                    })}
                  </div>
                </fieldset>
              )}

              {step === 1 && (
                <div className="flex flex-col gap-8">
                  <Choice legend="Rough size" options={sizes} value={data.size} onChange={(v) => set('size', v)} name="size" />
                  <Choice
                    legend="When would you like it done?"
                    options={timelines}
                    value={data.timeline}
                    onChange={(v) => set('timeline', v)}
                    name="timeline"
                  />
                  <Choice
                    legend="Rough budget (optional)"
                    options={budgets}
                    value={data.budget}
                    onChange={(v) => set('budget', v)}
                    name="budget"
                  />
                </div>
              )}

              {step === 2 && (
                <fieldset className="grid gap-4 sm:grid-cols-2">
                  <legend className="mb-4 font-serif text-2xl tracking-tight">Where and who?</legend>
                  <Field label="Full name" value={data.name} onChange={(v) => set('name', v)} autoComplete="name" required />
                  <Field label="Email" type="email" value={data.email} onChange={(v) => set('email', v)} autoComplete="email" required />
                  <Field label="Phone (optional)" type="tel" value={data.phone} onChange={(v) => set('phone', v)} autoComplete="tel" />
                  <Field
                    label="Project town or area"
                    value={data.location}
                    onChange={(v) => set('location', v)}
                    autoComplete="address-level2"
                    required
                  />
                  <label className="flex flex-col gap-2 text-sm sm:col-span-2">
                    Anything we should know? (optional)
                    <textarea
                      rows={3}
                      value={data.notes}
                      onChange={(e) => set('notes', e.target.value)}
                      className="rounded-md border bg-background px-3 py-2.5 text-base leading-relaxed"
                    />
                  </label>
                </fieldset>
              )}
              </div>

              {error && (
                <p role="alert" className="form-error">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setError('')
                    moved.current = true
                    setStep((s) => s - 1)
                  }}
                  className={cn('inline-flex items-center gap-2 text-sm', step === 0 && 'invisible')}
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Back
                </button>
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
                >
                  {step < 2 ? 'Continue' : sending ? 'Sending…' : site.crewdocketForm ? 'Send inquiry' : 'Prepare inquiry'}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Choice(props: { legend: string; options: string[]; value: string; onChange: (v: string) => void; name: string }) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-3 font-serif text-2xl tracking-tight">{props.legend}</legend>
      <div className="grid grid-cols-2 gap-2">
        {props.options.map((o) => (
          <label
            key={o}
            className={cn(
              'flex cursor-pointer items-center gap-3 rounded-md border px-4 py-3.5 text-sm transition-colors',
              props.value === o ? 'border-primary bg-primary/5' : 'hover:border-foreground',
            )}
          >
            <input
              type="radio"
              name={props.name}
              checked={props.value === o}
              onChange={() => props.onChange(o)}
              className="size-4 accent-[var(--primary)]"
            />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Field(props: {
  label: string
  value: string
  onChange: (v: string) => void
  type?: string
  autoComplete?: string
  required?: boolean
}) {
  return (
    <label className="flex flex-col gap-2 text-sm">
      {props.label}
      <input
        type={props.type ?? 'text'}
        value={props.value}
        required={props.required}
        autoComplete={props.autoComplete}
        onChange={(e) => props.onChange(e.target.value)}
        className="rounded-md border bg-background px-3 py-2.5 text-base"
      />
    </label>
  )
}
