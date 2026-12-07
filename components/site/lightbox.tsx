'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

/** Opens any <figure data-full> inside it in a full-screen viewer when its photo is clicked. */
export function Lightbox({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [shown, setShown] = useState<{ src: string; alt: string; caption: string } | null>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const onClick = (e: MouseEvent) => {
      const img = (e.target as HTMLElement).closest('img')
      const fig = img?.closest<HTMLElement>('figure[data-full]')
      if (!img || !fig) return
      setShown({ src: fig.dataset.full ?? img.currentSrc, alt: img.alt, caption: fig.querySelector('figcaption')?.textContent ?? '' })
      try {
        dialog.current?.showModal()
      } catch {}
    }
    el.addEventListener('click', onClick)
    return () => el.removeEventListener('click', onClick)
  }, [])

  const close = () => dialog.current?.close()

  return (
    <div ref={root}>
      {children}
      <dialog
        ref={dialog}
        onClick={(e) => e.target === dialog.current && close()}
        className="m-auto max-h-[94vh] max-w-[94vw] bg-transparent p-0 backdrop:bg-black/85"
      >
        {shown && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shown.src} alt={shown.alt} className="max-h-[86vh] max-w-[94vw] rounded-sm" />
            {shown.caption && <p className="mt-2.5 text-center text-[15px] text-white/90">{shown.caption}</p>}
          </>
        )}
        <button type="button" onClick={close} aria-label="Close" className="fixed right-3.5 top-3.5 grid size-11 place-items-center rounded-full bg-white text-2xl text-black">
          ×
        </button>
      </dialog>
    </div>
  )
}
