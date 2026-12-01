'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useApp } from '@/components/providers/app-provider'
import { cn } from '@/lib/utils'

const JOURNEYS = {
  buying: {
    steps: ['Set requirements & budget', 'Mortgage pre-approval', 'Shortlist & viewings', 'Offer & negotiation', 'Legal due diligence', 'Completion & handover'],
    tiers: [
      { name: 'Essential', price: 'Free', features: ['AI property matching', 'Saved searches & alerts', 'Buying checklist'] },
      { name: 'Guided', price: '$299', featured: true, features: ['Everything in Essential', 'Dedicated buyer advisor', 'Virtual viewings', 'Offer strategy session'] },
      { name: 'Concierge', price: '$1,499', features: ['Everything in Guided', 'Legal & conveyancing partner', 'International relocation support', 'Negotiation on your behalf'] },
    ],
  },
  selling: {
    steps: ['Free valuation', 'Photos & listing', 'Global promotion', 'Viewings & enquiries', 'Offer acceptance', 'Sale completion'],
    tiers: [
      { name: 'Basic listing', price: 'Free', features: ['1 active listing', 'Standard placement', 'Enquiry inbox'] },
      { name: 'Premium', price: '$199/mo', featured: true, features: ['Unlimited listings', 'Featured placement', 'Professional photography', 'Performance analytics'] },
      { name: 'Full service', price: '1.5% fee', features: ['Everything in Premium', 'Dedicated sales agent', 'Buyer vetting', 'Contract management'] },
    ],
  },
} as const

export function PlansView() {
  const [journey, setJourney] = useState<keyof typeof JOURNEYS>('buying')
  const [chosen, setChosen] = useState<string | null>(null)
  const { pushNotification } = useApp()
  const data = JOURNEYS[journey]

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div role="tablist" aria-label="Plan type" className="inline-flex rounded-xl border border-border p-1">
        {(['buying', 'selling'] as const).map((j) => (
          <button
            key={j}
            role="tab"
            type="button"
            aria-selected={journey === j}
            onClick={() => {
              setJourney(j)
              setChosen(null)
            }}
            className={cn('rounded-lg px-5 py-2 text-sm font-semibold capitalize', journey === j ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-primary')}
          >
            {j} plan
          </button>
        ))}
      </div>

      <ol className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {data.steps.map((s, i) => (
          <li key={s} className="flex flex-col gap-2 rounded-2xl border border-border p-4">
            <span className="grid size-8 place-items-center rounded-full bg-accent/10 text-sm font-bold text-accent">{i + 1}</span>
            <span className="text-sm font-medium text-primary">{s}</span>
          </li>
        ))}
      </ol>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {data.tiers.map((t) => (
          <div
            key={t.name}
            className={cn('flex flex-col gap-5 rounded-3xl border p-7', 'featured' in t && t.featured ? 'border-primary bg-primary text-primary-foreground shadow-xl' : 'border-border')}
          >
            <div>
              <h2 className="font-semibold">{t.name}</h2>
              <p className="mt-2 font-heading text-3xl font-extrabold">{t.price}</p>
            </div>
            <ul className="flex flex-col gap-2.5">
              {t.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm">
                  <Check className="size-4 shrink-0 text-accent" aria-hidden="true" /> {f}
                </li>
              ))}
            </ul>
            <Button
              className={cn('mt-auto h-11', 'featured' in t && t.featured && 'bg-accent text-accent-foreground hover:bg-accent/90')}
              variant={'featured' in t && t.featured ? 'default' : 'outline'}
              onClick={() => {
                setChosen(t.name)
                pushNotification({ title: `${t.name} plan selected`, body: `An advisor will contact you about your ${journey} plan.`, kind: 'system', href: '/plans' })
              }}
            >
              {chosen === t.name ? 'Selected ✓' : `Choose ${t.name}`}
            </Button>
          </div>
        ))}
      </div>
      {chosen && (
        <p role="status" className="mt-6 rounded-xl bg-accent/10 p-4 text-sm text-primary">
          Great choice. Your <strong>{chosen}</strong> {journey} plan request has been received — check notifications for updates.
        </p>
      )}
    </div>
  )
}
