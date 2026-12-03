'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

const scopes = [
  'Flagstone patio or walk',
  'Stone steps or porch',
  'Drainage or grading',
  'Railings',
  'Landscape lighting',
  'Timber pavilion or deck',
  'Fire feature',
  'Custom deck or terrace',
  'Custom outdoor table',
  'Yearly property care',
  'Something else',
]
const sizes = ['Under 20 m²', '20 to 60 m²', 'Over 60 m²', 'Not sure yet']
const timelines = ['This season', 'Next spring', 'Within a year', 'Just planning']
const stepNames = ['Scope', 'Size & timing', 'Your details']

type Data = {
  scope: string[]
  size: string
  timeline: string
  name: string
  email: string
  phone: string
  address: string
  notes: string
}

const empty: Data = { scope: [], size: '', timeline: '', name: '', email: '', phone: '', address: '', notes: '' }

export function ConsultForm() {
  const [step, setStep] = useState(0)
  const [data, setData] = useState<Data>(empty)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const set = <K extends keyof Data>(k: K, v: Data[K]) => {
    setData((d) => ({ ...d, [k]: v }))
    setError('')
  }

  const next = () => {
    if (step === 0 && !data.scope.length) return setError('Pick at least one type of work.')
    if (step === 1 && (!data.size || !data.timeline)) return setError('Choose a rough size and a timeline.')
    setError('')
    setStep((s) => s + 1)
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step < 2) return next()
    if (!data.name.trim() || !/^\S+@\S+\.\S+$/.test(data.email) || !data.address.trim())
      return setError('Add your name, a valid email and the property address.')
    setSent(true)
  }

  return (
    <section id="consult" className="border-t bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-12 md:px-10 md:py-28">
        <div className="flex flex-col gap-10 md:col-span-5">
          <div className="flex flex-col gap-4">
            <p className="text-xs uppercase tracking-[0.2em] text-accent">Consultation</p>
            <h2 className="font-display text-4xl font-medium tracking-[-0.03em] text-balance md:text-6xl">
              Walk the property with us.
            </h2>
            <p className="max-w-sm leading-relaxed text-primary-foreground/80">
              Three short steps. We reply within two working days to set a site visit, which is free within an hour of
              Collingwood.
            </p>
          </div>

          <div className="flex flex-col">
            <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/60">What happens next</p>
            <ol className="mt-4 flex flex-col border-t border-primary-foreground/15">
              {[
                ['Site walk', 'An hour on the property with the person who will run the job, not a salesperson.'],
                ['Drawn proposal', 'A plan with grades, drainage and lighting marked, plus a fixed, itemized price.'],
                ['Booked crew', 'A start date and one crew from first dig to final walk-through.'],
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
              href="tel:+17055550199"
              className="font-display text-2xl tracking-tight text-primary-foreground transition-colors hover:text-accent"
            >
              (705) 555-0199
            </a>
            <a href="mailto:hello@collingwoodexteriors.ca" className="transition-colors hover:text-accent">
              hello@collingwoodexteriors.ca
            </a>
          </div>
        </div>

        <div className="rounded-md bg-card p-5 text-foreground md:col-span-7 md:self-start md:p-8">
          {sent ? (
            <div className="flex flex-col items-start gap-4 py-6" role="status">
              <span className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Check className="size-5" aria-hidden="true" />
              </span>
              <h3 className="font-serif text-3xl tracking-tight">Thank you, {data.name.split(' ')[0]}.</h3>
              <p className="leading-relaxed text-muted-foreground">
                Your project brief is ready. Open it in your email app, review it, then press send to request your visit.
                <a className="solid-link mt-5" href={`mailto:hello@collingwoodexteriors.ca?subject=Site%20visit%20request&body=${encodeURIComponent([data.name, data.email, data.phone, data.address, data.scope.join(', '), data.size, data.timeline, data.notes].filter(Boolean).join('\n'))}`}>Open email draft ↗</a>
              </p>
              <button
                onClick={() => {
                  setData(empty)
                  setStep(0)
                  setSent(false)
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
                </div>
              )}

              {step === 2 && (
                <fieldset className="grid gap-4 sm:grid-cols-2">
                  <legend className="mb-4 font-serif text-2xl tracking-tight">Where and who?</legend>
                  <Field label="Full name" value={data.name} onChange={(v) => set('name', v)} autoComplete="name" required />
                  <Field label="Email" type="email" value={data.email} onChange={(v) => set('email', v)} autoComplete="email" required />
                  <Field label="Phone (optional)" type="tel" value={data.phone} onChange={(v) => set('phone', v)} autoComplete="tel" />
                  <Field
                    label="Property address"
                    value={data.address}
                    onChange={(v) => set('address', v)}
                    autoComplete="street-address"
                    required
                  />
                  <label className="flex flex-col gap-2 text-sm sm:col-span-2">
                    Anything we should know? (optional)
                    <textarea
                      rows={3}
                      value={data.notes}
                      onChange={(e) => set('notes', e.target.value)}
                      className="rounded-md border bg-background px-3 py-2.5 leading-relaxed"
                    />
                  </label>
                </fieldset>
              )}

              {error && (
                <p role="alert" className="text-sm text-primary">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setError('')
                    setStep((s) => s - 1)
                  }}
                  className={cn('inline-flex items-center gap-2 text-sm', step === 0 && 'invisible')}
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Back
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
                >
                  {step < 2 ? 'Continue' : 'Request consultation'}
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
        className="rounded-md border bg-background px-3 py-2.5"
      />
    </label>
  )
}
