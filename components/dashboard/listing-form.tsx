'use client'

import { Button } from '@/components/ui/button'
import { dashFieldClass } from './dashboard-shell'
import { LISTING_MODES, PROPERTY_TYPES } from '@/lib/constants'
import { USD_RATES } from '@/lib/currency'
import type { CurrencyCode, ListingMode, PropertyType } from '@/lib/types'

export interface ListingDraft {
  title: string
  mode: ListingMode
  type: PropertyType
  price: number
  currency: CurrencyCode
  city: string
  country: string
  areaSqm: number
  bedrooms?: number
}

const IMAGE_BY_TYPE: Record<PropertyType, string> = {
  villa: '/images/villa-dubai.png',
  house: '/images/house-austin.png',
  apartment: '/images/apartment-london.png',
  flat: '/images/flat-mumbai.png',
  commercial: '/images/commercial-singapore.png',
  land: '/images/land-tuscany.png',
  plot: '/images/plot-sydney.png',
}

export function imageForType(type: PropertyType) {
  return IMAGE_BY_TYPE[type]
}

export function ListingForm({ onSubmit, onCancel }: { onSubmit: (d: ListingDraft) => void; onCancel: () => void }) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        const f = new FormData(e.currentTarget)
        const bedrooms = Number(f.get('bedrooms'))
        onSubmit({
          title: String(f.get('title')).trim(),
          mode: f.get('mode') as ListingMode,
          type: f.get('type') as PropertyType,
          price: Number(f.get('price')),
          currency: f.get('currency') as CurrencyCode,
          city: String(f.get('city')).trim(),
          country: String(f.get('country')).trim(),
          areaSqm: Number(f.get('area')),
          bedrooms: bedrooms > 0 ? bedrooms : undefined,
        })
      }}
      className="grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4"
    >
      <label className="flex flex-col gap-1.5 text-sm font-medium sm:col-span-2">
        Listing title
        <input name="title" required minLength={5} maxLength={90} className={dashFieldClass} placeholder="e.g. Sea-view 3 bed apartment" />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Listing for
        <select name="mode" className={dashFieldClass}>
          {LISTING_MODES.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Property type
        <select name="type" className={dashFieldClass}>
          {PROPERTY_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Price
        <input name="price" type="number" required min={1} className={dashFieldClass} placeholder="850000" />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Currency
        <select name="currency" className={dashFieldClass} defaultValue="USD">
          {Object.keys(USD_RATES).map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        City
        <input name="city" required className={dashFieldClass} placeholder="Lisbon" />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Country
        <input name="country" required className={dashFieldClass} placeholder="Portugal" />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Area (m²)
        <input name="area" type="number" required min={1} className={dashFieldClass} placeholder="120" />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Bedrooms
        <input name="bedrooms" type="number" min={0} className={dashFieldClass} placeholder="3" />
      </label>
      <div className="flex items-end gap-2 sm:col-span-2">
        <Button type="submit" className="h-10 px-5">
          Publish listing
        </Button>
        <Button type="button" variant="ghost" className="h-10" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
