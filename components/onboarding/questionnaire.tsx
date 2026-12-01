'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { useApp } from '@/components/providers/app-provider'
import { MatchList } from './match-list'
import { LISTING_MODES, PROPERTY_TYPES } from '@/lib/constants'
import { matchProperties } from '@/lib/services/properties'
import type { CustomerRequirements } from '@/lib/types'
import { cn } from '@/lib/utils'

const BUDGETS = [
  { label: 'Under $250K', value: 250_000 },
  { label: '$250K – $750K', value: 750_000 },
  { label: '$750K – $2M', value: 2_000_000 },
  { label: '$2M – $5M', value: 5_000_000 },
  { label: '$5M+', value: 50_000_000 },
]
const TIMELINES = ['Immediately', 'Within 3 months', '3 – 6 months', '6 – 12 months', 'Just exploring']
const PAYMENTS = [
  { value: 'cash', label: 'Cash' },
  { value: 'credit', label: 'Credit' },
  { value: 'loan', label: 'Loan / Mortgage' },
] as const
const PURPOSES = ['Primary residence', 'Investment', 'Holiday home', 'Business premises', 'Relocation', 'Development']
const EXPERIENCE = [
  { value: 'bought', label: 'Yes, I have bought' },
  { value: 'sold', label: 'Yes, I have sold' },
  { value: 'both', label: 'Both bought and sold' },
  { value: 'none', label: 'No, this is my first time' },
] as const

const fieldClass =
  'h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30'

function Choice({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        'rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors',
        selected ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:border-primary/40 hover:bg-muted',
      )}
    >
      {children}
    </button>
  )
}

export function Questionnaire({ countries }: { countries: string[] }) {
  const { requirements, setRequirements } = useApp()
  const [req, setReq] = useState<CustomerRequirements>(requirements)
  const [step, setStep] = useState(0)
  const set = (patch: Partial<CustomerRequirements>) => setReq((r) => ({ ...r, ...patch }))

  const steps = [
    {
      title: 'What type of property do you need?',
      valid: !!req.propertyType && !!req.mode,
      body: (
        <div className="flex flex-col gap-5">
          <div className="grid grid-cols-3 gap-2">
            {LISTING_MODES.map((m) => (
              <Choice key={m.value} selected={req.mode === m.value} onClick={() => set({ mode: m.value })}>
                {m.label}
              </Choice>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {PROPERTY_TYPES.map((t) => (
              <Choice key={t.value} selected={req.propertyType === t.value} onClick={() => set({ propertyType: t.value })}>
                {t.label}
              </Choice>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: 'Where do you want it?',
      valid: !!req.country,
      body: (
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Country
            <select value={req.country ?? ''} onChange={(e) => set({ country: e.target.value || undefined })} className={fieldClass}>
              <option value="">Select a country</option>
              {countries.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            City or area (optional)
            <input value={req.city ?? ''} onChange={(e) => set({ city: e.target.value || undefined })} placeholder="e.g. Dubai" className={fieldClass} />
          </label>
        </div>
      ),
    },
    {
      title: 'What is your budget?',
      valid: !!req.budgetUsd,
      body: (
        <div className="grid gap-2 sm:grid-cols-2">
          {BUDGETS.map((b) => (
            <Choice key={b.value} selected={req.budgetUsd === b.value} onClick={() => set({ budgetUsd: b.value })}>
              {b.label}
            </Choice>
          ))}
          <p className="text-xs text-muted-foreground sm:col-span-2">Budgets are in USD; we convert local prices automatically.</p>
        </div>
      ),
    },
    {
      title: `When do you want to ${req.mode ?? 'buy or rent'}?`,
      valid: !!req.timeline,
      body: (
        <div className="grid gap-2 sm:grid-cols-2">
          {TIMELINES.map((t) => (
            <Choice key={t} selected={req.timeline === t} onClick={() => set({ timeline: t })}>
              {t}
            </Choice>
          ))}
        </div>
      ),
    },
    {
      title: 'How do you plan to pay?',
      valid: !!req.paymentMethod,
      body: (
        <div className="grid gap-2 sm:grid-cols-3">
          {PAYMENTS.map((p) => (
            <Choice key={p.value} selected={req.paymentMethod === p.value} onClick={() => set({ paymentMethod: p.value })}>
              {p.label}
            </Choice>
          ))}
        </div>
      ),
    },
    {
      title: 'Why do you need the property?',
      valid: !!req.purpose,
      body: (
        <div className="grid gap-2 sm:grid-cols-2">
          {PURPOSES.map((p) => (
            <Choice key={p} selected={req.purpose === p} onClick={() => set({ purpose: p })}>
              {p}
            </Choice>
          ))}
        </div>
      ),
    },
    {
      title: 'Have you previously bought or sold a property?',
      valid: !!req.previousExperience,
      body: (
        <div className="grid gap-2 sm:grid-cols-2">
          {EXPERIENCE.map((x) => (
            <Choice key={x.value} selected={req.previousExperience === x.value} onClick={() => set({ previousExperience: x.value })}>
              {x.label}
            </Choice>
          ))}
        </div>
      ),
    },
  ]

  const done = step >= steps.length
  const current = steps[step]
  const progress = Math.round((Math.min(step, steps.length) / steps.length) * 100)

  if (done) {
    const matches = matchProperties(req, 5)
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <p className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
          <Sparkles className="size-3.5" aria-hidden="true" /> Your profile is ready
        </p>
        <h1 className="mt-4 text-3xl font-bold text-primary">Your top property matches</h1>
        <p className="mt-2 text-muted-foreground">
          Ranked against your type, location, budget and timeline. We&apos;ll notify you when new matches are listed.
        </p>
        <div className="mt-8">
          <MatchList matches={matches} />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/assistant" className={cn(buttonVariants(), 'h-11 px-5')}>
            Refine with AI assistant
          </Link>
          <Link href={`/properties?${new URLSearchParams({ ...(req.mode && { mode: req.mode }), ...(req.propertyType && { type: req.propertyType }), ...(req.country && { country: req.country }) })}`} className={cn(buttonVariants({ variant: 'outline' }), 'h-11 px-5')}>
            Browse all results
          </Link>
          <Button variant="ghost" className="h-11 px-5" onClick={() => setStep(0)}>
            Edit answers
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold text-accent">
          Question {step + 1} of {steps.length}
        </span>
        <span className="text-muted-foreground">{progress}% complete</span>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label="Questionnaire progress">
        <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${progress}%` }} />
      </div>

      <section className="mt-10" aria-live="polite">
        <h1 className="text-2xl font-bold text-primary md:text-3xl">{current.title}</h1>
        <div className="mt-6">{current.body}</div>
      </section>

      <div className="mt-10 flex items-center justify-between border-t border-border pt-6">
        <Button variant="ghost" className="h-11 gap-2 px-4" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
          <ArrowLeft className="size-4" aria-hidden="true" /> Back
        </Button>
        <Button
          className="h-11 gap-2 px-6"
          disabled={!current.valid}
          onClick={() => {
            if (step === steps.length - 1) setRequirements(req)
            setStep((s) => s + 1)
          }}
        >
          {step === steps.length - 1 ? 'See my matches' : 'Continue'}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  )
}
