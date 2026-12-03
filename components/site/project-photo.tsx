import Image from 'next/image'
import type { ComponentProps } from 'react'
import sources from '@/lib/project-image-sources.json'

const sourceSets: Record<string, string> = sources

export function ProjectPhoto(props: ComponentProps<typeof Image>) {
  const sourceSet = typeof props.src === 'string' ? sourceSets[props.src] : undefined
  if (!sourceSet) return <Image {...props} />

  return (
    <picture>
      <source type="image/webp" srcSet={sourceSet} sizes={props.sizes ?? '100vw'} />
      <Image {...props} />
    </picture>
  )
}
