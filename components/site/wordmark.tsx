import { site } from '@/lib/site'

export function Mark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" className={className} aria-hidden="true" fill="none">
      <path d="M31.5 11.5a14 14 0 1 0 0 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M34.5 15.5H23l-5 6.5M34.5 22H18l-5 6.5h21.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Wordmark({ sub = true, className = '' }: { sub?: boolean; className?: string }) {
  return (
    <span className={['flex items-center gap-2.5', className].join(' ')}>
      <Mark className="size-9 shrink-0 text-accent md:size-11" />
      <span className="flex flex-col leading-none">
        <span style={{ fontFamily: "Georgia, serif" }} className="text-[1.35rem] tracking-[-0.035em] md:text-[1.65rem]">Collingwood</span>
        <span className="mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.32em]">Exteriors</span>
        {sub && <span className="mt-1.5 hidden text-[0.58rem] uppercase tracking-[0.16em] opacity-75 lg:block">{site.tagline}</span>}
      </span>
    </span>
  )
}
