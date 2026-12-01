'use client'

import { useState } from 'react'
import { Building, CheckCircle2, FileCheck2, Home, Landmark, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useApp } from '@/components/providers/app-provider'
import { cn } from '@/lib/utils'

const CATEGORIES = [
  { id: 'home', label: 'Home insurance', icon: Home },
  { id: 'landlord', label: 'Landlord cover', icon: Building },
  { id: 'title', label: 'Title insurance', icon: FileCheck2 },
  { id: 'mortgage', label: 'Mortgage protection', icon: Landmark },
] as const

type Category = (typeof CATEGORIES)[number]['id']

const OFFERS: Record<Category, { provider: string; from: string; rating: number; cover: string }[]> = {
  home: [
    { provider: 'Atlas Mutual', from: '$32/mo', rating: 4.8, cover: 'Buildings & contents up to $2M' },
    { provider: 'Harbor Shield', from: '$27/mo', rating: 4.6, cover: 'Buildings up to $1.5M, flood add-on' },
    { provider: 'Meridian Home', from: '$41/mo', rating: 4.9, cover: 'High-value homes, worldwide contents' },
  ],
  landlord: [
    { provider: 'Keystone Rentals', from: '$24/mo', rating: 4.7, cover: 'Rent guarantee + liability' },
    { provider: 'Atlas Mutual', from: '$29/mo', rating: 4.8, cover: 'Multi-unit portfolios' },
  ],
  title: [
    { provider: 'ClearDeed Global', from: '$450 one-off', rating: 4.9, cover: 'Cross-border title defects' },
    { provider: 'Sterling Title', from: '$380 one-off', rating: 4.5, cover: 'Residential title protection' },
  ],
  mortgage: [
    { provider: 'Lifeline Assurance', from: '$18/mo', rating: 4.6, cover: 'Repayments if unable to work' },
    { provider: 'Harbor Shield', from: '$22/mo', rating: 4.7, cover: 'Life + critical illness' },
  ],
}

export function InsuranceMarketplace() {
  const [cat, setCat] = useState<Category>('home')
  const [quoted, setQuoted] = useState<string[]>([])
  const { pushNotification } = useApp()

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div role="tablist" aria-label="Insurance type" className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            role="tab"
            type="button"
            aria-selected={cat === c.id}
            onClick={() => setCat(c.id)}
            className={cn('flex items-center gap-3 rounded-2xl border p-4 text-left text-sm font-semibold', cat === c.id ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:bg-muted')}
          >
            <c.icon className={cn('size-5', cat === c.id ? 'text-accent' : 'text-primary')} aria-hidden="true" />
            {c.label}
          </button>
        ))}
      </div>

      <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {OFFERS[cat].map((o) => {
          const key = `${cat}-${o.provider}`
          const done = quoted.includes(key)
          return (
            <li key={key} className="flex flex-col gap-4 rounded-2xl border border-border p-6">
              <div className="flex items-start justify-between">
                <h2 className="font-semibold text-primary">{o.provider}</h2>
                <span className="flex items-center gap-1 text-sm font-medium">
                  <Star className="size-4 fill-accent text-accent" aria-hidden="true" /> {o.rating}
                  <span className="sr-only">out of 5</span>
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{o.cover}</p>
              <p className="font-heading text-2xl font-bold text-primary">
                <span className="text-sm font-medium text-muted-foreground">From </span>
                {o.from}
              </p>
              <Button
                className="h-10"
                variant={done ? 'outline' : 'default'}
                disabled={done}
                onClick={() => {
                  setQuoted((q) => [...q, key])
                  pushNotification({ title: 'Quote requested', body: `${o.provider} will email your personalised quote.`, kind: 'system', href: '/insurance' })
                }}
              >
                {done ? (
                  <>
                    <CheckCircle2 className="size-4 text-accent" aria-hidden="true" /> Quote requested
                  </>
                ) : (
                  'Get a quote'
                )}
              </Button>
            </li>
          )
        })}
      </ul>
      <p className="mt-8 text-xs text-muted-foreground">
        PropertyTraders is an introducer, not an insurer. Quotes are provided by partner insurers and subject to their terms.
      </p>
    </div>
  )
}
