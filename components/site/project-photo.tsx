import Image from 'next/image'
import type { ComponentProps } from 'react'
import sources from '@/lib/project-image-sources.json'

const sourceSets: Record<string, string> = sources

export function ProjectPhoto(props: ComponentProps<typeof Image>) {
  const sourceSet = typeof props.src === 'string' ? sourceSets[props.src] : undefined
  if (!sourceSet) return <Image {...props} />

  const { priority, preload, ...image } = props
  const eager = Boolean(priority || preload)

  return (
    <picture className={props.fill ? 'project-photo-fill' : undefined}>
      <source type="image/webp" srcSet={sourceSet} sizes={props.sizes ?? '100vw'} />
      <Image {...image} loading={eager ? "eager" : image.loading} fetchPriority={eager ? "high" : image.fetchPriority} />
    </picture>
  )
}
