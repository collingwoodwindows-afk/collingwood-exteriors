import Image from 'next/image'

export function Testimonial() {
  return (
    <section aria-labelledby="testimonial-quote" className="relative isolate overflow-hidden bg-foreground text-primary-foreground">
      <Image
        src="/work/timber-pavilion.png"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover opacity-45"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-foreground via-foreground/80 to-foreground/20" aria-hidden="true" />

      <figure className="mx-auto flex min-h-[80svh] max-w-7xl flex-col justify-center px-5 py-28 md:px-10">
        <p className="text-xs uppercase tracking-[0.24em] text-accent">From a client</p>
        <blockquote id="testimonial-quote" className="mt-8 max-w-4xl">
          <p className="font-display text-3xl font-medium leading-[1.1] tracking-[-0.025em] text-balance md:text-5xl lg:text-6xl">
            {'\u201CThey walked the property three times before they gave us a number. Four winters later, not one stone has moved.\u201D'}
          </p>
        </blockquote>
        <figcaption className="mt-12 flex flex-col gap-1 border-l-2 border-accent pl-5">
          <span className="font-display text-lg tracking-tight">Margaret and Tom H.</span>
          <span className="text-sm text-primary-foreground/65">Granite terrace and pavilion, The Blue Mountains</span>
        </figcaption>
      </figure>
    </section>
  )
}
