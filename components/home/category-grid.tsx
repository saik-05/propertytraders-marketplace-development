import Link from 'next/link'
import { Building, Building2, Castle, Home, LandPlot, Store, Trees } from 'lucide-react'
import { PROPERTY_TYPES } from '@/lib/constants'
import type { PropertyType } from '@/lib/types'

const ICONS: Record<PropertyType, React.ComponentType<{ className?: string }>> = {
  villa: Castle,
  house: Home,
  apartment: Building2,
  flat: Building,
  commercial: Store,
  land: Trees,
  plot: LandPlot,
}

export function CategoryGrid() {
  return (
    <section aria-labelledby="categories-heading" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold tracking-wide text-accent uppercase">Browse by category</p>
        <h2 id="categories-heading" className="text-3xl font-bold text-primary">
          Every kind of property, one marketplace
        </h2>
      </div>
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {PROPERTY_TYPES.map((t) => {
          const Icon = ICONS[t.value]
          return (
            <li key={t.value}>
              <Link
                href={`/properties?type=${t.value}`}
                className="group flex h-full flex-col gap-3 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-accent hover:bg-accent/5"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <Icon className="size-5" />
                </span>
                <span>
                  <span className="block font-semibold text-primary">{t.label}</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">{t.description}</span>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
