import { site } from '@/lib/site'

export function Mark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="currentColor">
      <rect x="3" y="21" width="12" height="7" />
      <rect x="17" y="21" width="12" height="7" />
      <rect x="9" y="12.5" width="14" height="7" />
      <path d="M16 3 L25 11 H7 Z" />
    </svg>
  )
}

export function Wordmark({ sub = true, className = '' }: { sub?: boolean; className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <Mark className="size-7 shrink-0 text-accent md:size-8" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-semibold tracking-tight md:text-xl">{site.name}</span>
        {sub && <span className="mt-1.5 text-[10px] uppercase tracking-[0.24em] opacity-60">{site.tagline}</span>}
      </span>
    </span>
  )
}
