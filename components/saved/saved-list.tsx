'use client'

import Link from 'next/link'
import { Heart } from 'lucide-react'
import { PropertyCard } from '@/components/property/property-card'
import { useApp } from '@/components/providers/app-provider'
import { buttonVariants } from '@/components/ui/button'
import type { Property } from '@/lib/types'
import { cn } from '@/lib/utils'

export function SavedList({ properties }: { properties: Property[] }) {
  const { savedIds } = useApp()
  const saved = properties.filter((p) => savedIds.includes(p.id))

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {saved.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border p-16 text-center">
          <Heart className="size-8 text-muted-foreground" aria-hidden="true" />
          <h2 className="font-semibold text-primary">No saved properties yet</h2>
          <p className="text-sm text-muted-foreground">Browse listings and tap the heart to build your shortlist.</p>
          <Link href="/properties" className={cn(buttonVariants(), 'mt-2 h-10 px-5')}>
            Browse properties
          </Link>
        </div>
      ) : (
        <>
          <p className="text-sm text-muted-foreground">{saved.length} saved</p>
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {saved.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
