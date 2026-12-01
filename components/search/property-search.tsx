'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useMemo, useState } from 'react'
import { SlidersHorizontal, X } from 'lucide-react'
import { PropertyCard } from '@/components/property/property-card'
import { Button } from '@/components/ui/button'
import { LISTING_MODES, PROPERTY_TYPES } from '@/lib/constants'
import { toUsd } from '@/lib/currency'
import { filterProperties } from '@/lib/services/properties'
import type { ListingMode, Property, PropertyType } from '@/lib/types'
import { cn } from '@/lib/utils'

const SORTS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'area-desc', label: 'Largest area' },
]

const fieldClass =
  'h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30'

export function PropertySearch({ properties, countries }: { properties: Property[]; countries: string[] }) {
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()
  const [showFilters, setShowFilters] = useState(false)

  const mode = (params.get('mode') as ListingMode | null) ?? undefined
  const type = (params.get('type') as PropertyType | null) ?? undefined
  const country = params.get('country') ?? undefined
  const q = params.get('q') ?? undefined
  const minPriceUsd = Number(params.get('min')) || undefined
  const maxPriceUsd = Number(params.get('max')) || undefined
  const bedrooms = Number(params.get('beds')) || undefined
  const sort = params.get('sort') ?? 'newest'

  function update(key: string, value?: string) {
    const next = new URLSearchParams(params.toString())
    if (value) next.set(key, value)
    else next.delete(key)
    router.replace(`${pathname}?${next.toString()}`, { scroll: false })
  }

  const results = useMemo(() => {
    const filtered = filterProperties(properties, { mode, type, country, q, minPriceUsd, maxPriceUsd, bedrooms })
    return [...filtered].sort((a, b) => {
      if (sort === 'price-asc') return toUsd(a.price, a.currency) - toUsd(b.price, b.currency)
      if (sort === 'price-desc') return toUsd(b.price, b.currency) - toUsd(a.price, a.currency)
      if (sort === 'area-desc') return b.areaSqm - a.areaSqm
      return b.listedAt.localeCompare(a.listedAt)
    })
  }, [properties, mode, type, country, q, minPriceUsd, maxPriceUsd, bedrooms, sort])

  const heading = mode
    ? `Properties to ${mode}`
    : type
      ? `${PROPERTY_TYPES.find((t) => t.value === type)?.label} listings`
      : 'All properties'

  const activeCount = [mode, type, country, q, minPriceUsd, maxPriceUsd, bedrooms].filter(Boolean).length

  return (
    <>
      <section className="border-b border-border bg-secondary/60">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-primary capitalize">{heading}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {results.length} {results.length === 1 ? 'property' : 'properties'} across {countries.length} countries
          </p>
          <div role="group" aria-label="Listing type" className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => update('mode')}
              aria-pressed={!mode}
              className={cn(
                'rounded-full border px-4 py-1.5 text-sm font-medium',
                !mode ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-background hover:bg-muted',
              )}
            >
              All
            </button>
            {LISTING_MODES.map((m) => (
              <button
                key={m.value}
                type="button"
                onClick={() => update('mode', m.value)}
                aria-pressed={mode === m.value}
                className={cn(
                  'rounded-full border px-4 py-1.5 text-sm font-medium',
                  mode === m.value
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-background hover:bg-muted',
                )}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[280px_1fr] lg:px-8">
        <div className="flex items-center justify-between lg:hidden">
          <Button variant="outline" className="h-10 gap-2 px-4" onClick={() => setShowFilters((v) => !v)} aria-expanded={showFilters}>
            <SlidersHorizontal className="size-4" aria-hidden="true" /> Filters
            {activeCount > 0 && (
              <span className="rounded-full bg-accent px-1.5 text-xs text-accent-foreground">{activeCount}</span>
            )}
          </Button>
        </div>

        <aside
          aria-label="Filters"
          className={cn('flex-col gap-5 self-start rounded-2xl border border-border p-5 lg:sticky lg:top-24 lg:flex', showFilters ? 'flex' : 'hidden')}
        >
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-primary">Filters</h2>
            {activeCount > 0 && (
              <button
                type="button"
                onClick={() => router.replace(pathname, { scroll: false })}
                className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary"
              >
                <X className="size-3" aria-hidden="true" /> Clear all
              </button>
            )}
          </div>
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Keyword
            <input
              defaultValue={q}
              key={q}
              placeholder="e.g. Marina, Kensington"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.nativeEvent.isComposing && e.keyCode !== 229)
                  update('q', e.currentTarget.value.trim() || undefined)
              }}
              onBlur={(e) => update('q', e.currentTarget.value.trim() || undefined)}
              className={fieldClass}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Property type
            <select value={type ?? ''} onChange={(e) => update('type', e.target.value || undefined)} className={fieldClass}>
              <option value="">All types</option>
              {PROPERTY_TYPES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Country
            <select value={country ?? ''} onChange={(e) => update('country', e.target.value || undefined)} className={fieldClass}>
              <option value="">Any country</option>
              {countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <fieldset className="flex flex-col gap-1.5">
            <legend className="text-sm font-medium">Price (USD equivalent)</legend>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <label>
                <span className="sr-only">Minimum price</span>
                <input
                  type="number"
                  min={0}
                  inputMode="numeric"
                  placeholder="Min"
                  defaultValue={minPriceUsd}
                  key={`min-${minPriceUsd}`}
                  onBlur={(e) => update('min', e.currentTarget.value || undefined)}
                  className={fieldClass}
                />
              </label>
              <label>
                <span className="sr-only">Maximum price</span>
                <input
                  type="number"
                  min={0}
                  inputMode="numeric"
                  placeholder="Max"
                  defaultValue={maxPriceUsd}
                  key={`max-${maxPriceUsd}`}
                  onBlur={(e) => update('max', e.currentTarget.value || undefined)}
                  className={fieldClass}
                />
              </label>
            </div>
          </fieldset>
          <fieldset>
            <legend className="text-sm font-medium">Bedrooms</legend>
            <div className="mt-2 grid grid-cols-5 gap-1.5">
              {[undefined, 1, 2, 3, 4].map((b) => (
                <button
                  key={b ?? 'any'}
                  type="button"
                  aria-pressed={bedrooms === b}
                  onClick={() => update('beds', b ? String(b) : undefined)}
                  className={cn(
                    'h-9 rounded-lg border text-sm font-medium',
                    bedrooms === b ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:bg-muted',
                  )}
                >
                  {b ? `${b}+` : 'Any'}
                </button>
              ))}
            </div>
          </fieldset>
        </aside>

        <section aria-label="Results" className="flex flex-col gap-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground" aria-live="polite">
              Showing {results.length} results
            </p>
            <label className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Sort</span>
              <select value={sort} onChange={(e) => update('sort', e.target.value)} className={cn(fieldClass, 'w-auto')}>
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {results.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border p-12 text-center">
              <h2 className="font-semibold text-primary">No properties match these filters</h2>
              <p className="mt-1 text-sm text-muted-foreground">Try widening your price range or choosing another country.</p>
              <Button className="mt-4 h-10 px-4" onClick={() => router.replace(pathname)}>
                Reset filters
              </Button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((p, i) => (
                <PropertyCard key={p.id} property={p} priority={i < 3} />
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  )
}
