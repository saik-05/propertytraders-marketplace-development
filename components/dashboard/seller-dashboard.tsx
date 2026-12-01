'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DashboardShell, Panel, StatGrid, StatusPill } from './dashboard-shell'
import { ListingForm, imageForType } from './listing-form'
import { useApp } from '@/components/providers/app-provider'
import { formatPrice } from '@/lib/currency'
import { modeLabel, propertyTypeLabel } from '@/lib/constants'
import type { CurrencyCode, ListingMode, Property, PropertyType } from '@/lib/types'

type Status = 'active' | 'paused' | 'sold'

interface SellerListing {
  id: string
  title: string
  mode: ListingMode
  type: PropertyType
  price: number
  currency: CurrencyCode
  city: string
  country: string
  image: string
  status: Status
  views: number
  enquiries: number
  linkable: boolean
}

const ENQUIRIES = [
  { from: 'Priya S.', country: 'India', message: 'Is the price negotiable for a cash buyer?', time: '1h ago' },
  { from: 'James W.', country: 'United Kingdom', message: 'Could we arrange a virtual viewing this week?', time: '4h ago' },
  { from: 'Chen L.', country: 'Singapore', message: 'What are the annual service charges?', time: 'Yesterday' },
]

const STATUS_TONE = { active: 'good', paused: 'warn', sold: 'neutral' } as const

export function SellerDashboard({ seed, startWithForm }: { seed: Property[]; startWithForm: boolean }) {
  const { pushNotification } = useApp()
  const [showForm, setShowForm] = useState(startWithForm)
  const [listings, setListings] = useState<SellerListing[]>(() =>
    seed.map((p, i) => ({
      id: p.id,
      title: p.title,
      mode: p.mode,
      type: p.type,
      price: p.price,
      currency: p.currency,
      city: p.city,
      country: p.country,
      image: p.images[0],
      status: 'active',
      views: [1840, 960, 512][i] ?? 300,
      enquiries: [14, 6, 3][i] ?? 1,
      linkable: true,
    })),
  )

  const totalViews = listings.reduce((s, l) => s + l.views, 0)
  const totalEnquiries = listings.reduce((s, l) => s + l.enquiries, 0)

  return (
    <DashboardShell
      title="Seller dashboard"
      description="Create and manage your property listings."
      actions={
        <Button className="h-10 gap-2 bg-accent px-4 text-accent-foreground hover:bg-accent/90" onClick={() => setShowForm(true)}>
          <Plus className="size-4" aria-hidden="true" /> New listing
        </Button>
      }
    >
      <StatGrid
        stats={[
          { label: 'Active listings', value: String(listings.filter((l) => l.status === 'active').length) },
          { label: 'Total views', value: totalViews.toLocaleString(), hint: '+18% this week' },
          { label: 'Enquiries', value: String(totalEnquiries) },
          { label: 'Sold', value: String(listings.filter((l) => l.status === 'sold').length) },
        ]}
      />

      {showForm && (
        <Panel title="Create a listing">
          <ListingForm
            onCancel={() => setShowForm(false)}
            onSubmit={(d) => {
              setListings((ls) => [
                { ...d, id: crypto.randomUUID(), image: imageForType(d.type), status: 'active', views: 0, enquiries: 0, linkable: false },
                ...ls,
              ])
              setShowForm(false)
              pushNotification({ title: 'Listing published', body: `“${d.title}” is now live to buyers worldwide.`, kind: 'system', href: '/dashboard/seller' })
            }}
          />
        </Panel>
      )}

      <Panel title="Your listings">
        <ul className="divide-y divide-border">
          {listings.map((l) => (
            <li key={l.id} className="flex flex-col gap-4 p-5 md:flex-row md:items-center">
              <div className="relative h-20 w-full shrink-0 overflow-hidden rounded-xl md:w-28">
                <Image src={l.image} alt="" fill sizes="112px" className="object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  {l.linkable ? (
                    <Link href={`/properties/${l.id}`} className="font-semibold text-primary hover:text-accent">
                      {l.title}
                    </Link>
                  ) : (
                    <p className="font-semibold text-primary">{l.title}</p>
                  )}
                  <StatusPill tone={STATUS_TONE[l.status]}>{l.status}</StatusPill>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {propertyTypeLabel(l.type)} · {modeLabel(l.mode)} · {l.city}, {l.country}
                </p>
                <p className="mt-1 text-sm font-bold text-primary">{formatPrice(l.price, l.currency)}</p>
              </div>
              <dl className="flex gap-6 text-sm">
                <div>
                  <dt className="text-muted-foreground">Views</dt>
                  <dd className="font-semibold text-primary">{l.views.toLocaleString()}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Enquiries</dt>
                  <dd className="font-semibold text-primary">{l.enquiries}</dd>
                </div>
              </dl>
              <div className="flex items-center gap-2">
                <label className="sr-only" htmlFor={`status-${l.id}`}>
                  Status for {l.title}
                </label>
                <select
                  id={`status-${l.id}`}
                  value={l.status}
                  onChange={(e) => setListings((ls) => ls.map((x) => (x.id === l.id ? { ...x, status: e.target.value as Status } : x)))}
                  className="h-9 rounded-lg border border-input bg-background px-2 text-sm"
                >
                  <option value="active">Active</option>
                  <option value="paused">Paused</option>
                  <option value="sold">Sold</option>
                </select>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Delete ${l.title}`}
                  onClick={() => setListings((ls) => ls.filter((x) => x.id !== l.id))}
                >
                  <Trash2 className="size-4 text-destructive" />
                </Button>
              </div>
            </li>
          ))}
          {listings.length === 0 && <li className="p-8 text-center text-sm text-muted-foreground">No listings yet. Create your first one above.</li>}
        </ul>
      </Panel>

      <Panel title="Recent enquiries">
        <ul className="divide-y divide-border">
          {ENQUIRIES.map((e) => (
            <li key={e.from} className="flex items-start gap-4 p-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-sm font-bold text-primary">{e.from[0]}</span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-primary">
                  {e.from} <span className="font-normal text-muted-foreground">· {e.country}</span>
                </p>
                <p className="text-sm text-muted-foreground">{e.message}</p>
              </div>
              <span className="text-xs text-muted-foreground">{e.time}</span>
            </li>
          ))}
        </ul>
      </Panel>
    </DashboardShell>
  )
}
