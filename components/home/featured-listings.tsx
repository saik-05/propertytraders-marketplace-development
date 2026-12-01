import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PropertyCard } from '@/components/property/property-card'
import type { Property } from '@/lib/types'

export function FeaturedListings({ properties }: { properties: Property[] }) {
  return (
    <section aria-labelledby="featured-heading" className="bg-secondary/60">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold tracking-wide text-accent uppercase">Featured worldwide</p>
            <h2 id="featured-heading" className="text-3xl font-bold text-primary">
              Hand-picked listings this week
            </h2>
          </div>
          <Link
            href="/properties"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent"
          >
            View all properties <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((p, i) => (
            <PropertyCard key={p.id} property={p} priority={i < 3} />
          ))}
        </div>
      </div>
    </section>
  )
}
