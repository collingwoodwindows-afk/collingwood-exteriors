import { site } from '@/lib/site'

export function Mark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 42 42" className={className} aria-hidden="true" fill="none">
      <circle cx="21" cy="21" r="19.25" stroke="currentColor" strokeWidth=".85" />
      <path d="M24 13a9.5 9.5 0 1 0 0 16M31 14h-9v14h9m-9-7h7" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  )
}

export function Wordmark({ sub = true, className = '' }: { sub?: boolean; className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <Mark className="size-9 shrink-0 text-accent md:size-10" />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.25rem] tracking-[-0.035em] md:text-[1.5rem]">{site.name}</span>
        {sub && <span className="mt-1.5 text-[10px] uppercase tracking-[0.24em] opacity-60">{site.tagline}</span>}
      </span>
    </span>
  )
}
