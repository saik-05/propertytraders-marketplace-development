'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { MapPin, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PROPERTY_TYPES } from '@/lib/constants'
import { cn } from '@/lib/utils'

const TABS = [
  { value: 'buy', label: 'Buy' },
  { value: 'sell', label: 'Sell' },
  { value: 'rent', label: 'Rent' },
  { value: 'lease', label: 'Lease' },
] as const

type Tab = (typeof TABS)[number]['value']

export function HeroSearch({ countries }: { countries: string[] }) {
  const router = useRouter()
  const [tab, setTab] = useState<Tab>('buy')
  const [q, setQ] = useState('')
  const [type, setType] = useState('')
  const [country, setCountry] = useState('')

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (tab === 'sell') {
      router.push('/sell')
      return
    }
    const params = new URLSearchParams({ mode: tab })
    if (q.trim()) params.set('q', q.trim())
    if (type) params.set('type', type)
    if (country) params.set('country', country)
    router.push(`/properties?${params.toString()}`)
  }

  const fieldClass =
    'h-12 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30'

  return (
    <div className="w-full max-w-4xl rounded-2xl bg-background/95 p-3 shadow-2xl shadow-primary/20 backdrop-blur sm:p-4">
      <div role="tablist" aria-label="What would you like to do?" className="flex gap-1">
        {TABS.map((t) => (
          <button
            key={t.value}
            type="button"
            role="tab"
            aria-selected={tab === t.value}
            onClick={() => setTab(t.value)}
            className={cn(
              'rounded-lg px-4 py-2 text-sm font-semibold transition-colors',
              tab === t.value ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted',
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'sell' ? (
        <form onSubmit={onSubmit} className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
          <p className="flex-1 px-1 text-sm text-muted-foreground">
            List your villa, home, land or commercial space and reach verified buyers in 40+ countries.
          </p>
          <Button type="submit" className="h-12 px-6 text-sm">
            Start selling
          </Button>
        </form>
      ) : (
        <form onSubmit={onSubmit} className="mt-3 grid gap-2 md:grid-cols-[1.6fr_1fr_1fr_auto]">
          <label className="relative">
            <span className="sr-only">City, neighbourhood or keyword</span>
            <MapPin className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="City, neighbourhood or keyword"
              className={cn(fieldClass, 'pl-9')}
            />
          </label>
          <label>
            <span className="sr-only">Property type</span>
            <select value={type} onChange={(e) => setType(e.target.value)} className={fieldClass}>
              <option value="">All property types</option>
              {PROPERTY_TYPES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">Country</span>
            <select value={country} onChange={(e) => setCountry(e.target.value)} className={fieldClass}>
              <option value="">Any country</option>
              {countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <Button type="submit" className="h-12 gap-2 bg-accent px-6 text-sm text-accent-foreground hover:bg-accent/90">
            <Search className="size-4" aria-hidden="true" />
            Search
          </Button>
        </form>
      )}
    </div>
  )
}
