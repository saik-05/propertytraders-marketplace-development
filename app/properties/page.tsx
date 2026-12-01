import type { Metadata } from 'next'
import { Suspense } from 'react'
import { PropertySearch } from '@/components/search/property-search'
import { getAllProperties, getCountries } from '@/lib/services/properties'

export const metadata: Metadata = {
  title: 'Search properties',
  description: 'Search villas, houses, apartments, flats, commercial space, land and plots worldwide.',
}

export default function PropertiesPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-16 text-muted-foreground">Loading properties…</div>}>
      <PropertySearch properties={getAllProperties()} countries={getCountries()} />
    </Suspense>
  )
}
