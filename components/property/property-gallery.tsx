'use client'

import Image from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils'

export function PropertyGallery({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(0)

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-muted md:aspect-[21/9]">
        <Image
          src={images[active]}
          alt={`${title} — photo ${active + 1} of ${images.length}`}
          fill
          priority
          sizes="(min-width: 1280px) 1200px, 100vw"
          className="object-cover"
        />
        <span className="absolute right-4 bottom-4 rounded-full bg-primary/80 px-3 py-1 text-xs font-medium text-primary-foreground">
          {active + 1} / {images.length}
        </span>
      </div>
      {images.length > 1 && (
        <div className="flex gap-3" role="group" aria-label="Photo thumbnails">
          {images.map((src, i) => (
            <button
              key={src + i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-pressed={active === i}
              className={cn(
                'relative h-20 w-28 overflow-hidden rounded-xl ring-offset-2 transition',
                active === i ? 'ring-2 ring-accent' : 'opacity-70 hover:opacity-100',
              )}
            >
              <Image src={src} alt="" fill sizes="112px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
