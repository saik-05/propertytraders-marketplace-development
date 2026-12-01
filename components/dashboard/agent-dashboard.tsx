'use client'

import Link from 'next/link'
import { useState } from 'react'
import { UserPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DashboardShell, Panel, StatGrid, StatusPill, dashFieldClass } from './dashboard-shell'
import { formatPropertyPrice } from '@/lib/currency'
import type { Property } from '@/lib/types'

const STAGES = ['New lead', 'Contacted', 'Viewing', 'Offer', 'Closed'] as const
type Stage = (typeof STAGES)[number]

interface Client {
  id: string
  name: string
  email: string
  interest: string
  budget: string
  stage: Stage
}

const SEED: Client[] = [
  { id: 'c1', name: 'Aisha Rahman', email: 'aisha@example.com', interest: 'Villa · Dubai', budget: '$4M', stage: 'Viewing' },
  { id: 'c2', name: 'Marco Bellini', email: 'marco@example.com', interest: 'Land · Italy', budget: '$900K', stage: 'Offer' },
  { id: 'c3', name: 'Sarah Kim', email: 'sarah@example.com', interest: 'Apartment · London', budget: '$1.8M', stage: 'Contacted' },
  { id: 'c4', name: 'Rahul Mehta', email: 'rahul@example.com', interest: 'Flat · Mumbai', budget: '$350K', stage: 'New lead' },
  { id: 'c5', name: 'Liam O’Connor', email: 'liam@example.com', interest: 'House · Austin', budget: '$1.2M', stage: 'Closed' },
]

const TONE: Record<Stage, 'good' | 'warn' | 'bad' | 'neutral'> = {
  'New lead': 'neutral',
  Contacted: 'warn',
  Viewing: 'warn',
  Offer: 'good',
  Closed: 'good',
}

export function AgentDashboard({ listings }: { listings: Property[] }) {
  const [clients, setClients] = useState(SEED)
  const [adding, setAdding] = useState(false)

  return (
    <DashboardShell
      title="Agent dashboard"
      description="Your listings and customer pipeline in one view."
      actions={
        <Button className="h-10 gap-2 px-4" onClick={() => setAdding((a) => !a)}>
          <UserPlus className="size-4" aria-hidden="true" /> Add client
        </Button>
      }
    >
      <StatGrid
        stats={[
          { label: 'Managed listings', value: String(listings.length) },
          { label: 'Active clients', value: String(clients.filter((c) => c.stage !== 'Closed').length) },
          { label: 'Offers in progress', value: String(clients.filter((c) => c.stage === 'Offer').length) },
          { label: 'Commission (YTD)', value: '$184K', hint: '+12% vs last year' },
        ]}
      />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5" aria-label="Pipeline summary">
        {STAGES.map((s) => (
          <div key={s} className="rounded-xl border border-border p-3 text-center">
            <p className="text-xs text-muted-foreground">{s}</p>
            <p className="font-heading text-xl font-bold text-primary">{clients.filter((c) => c.stage === s).length}</p>
          </div>
        ))}
      </div>

      {adding && (
        <Panel title="New client">
          <form
            className="grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-5"
            onSubmit={(e) => {
              e.preventDefault()
              const f = new FormData(e.currentTarget)
              setClients((cs) => [
                {
                  id: crypto.randomUUID(),
                  name: String(f.get('name')).trim(),
                  email: String(f.get('email')).trim(),
                  interest: String(f.get('interest')).trim(),
                  budget: String(f.get('budget')).trim(),
                  stage: 'New lead',
                },
                ...cs,
              ])
              setAdding(false)
            }}
          >
            <label className="flex flex-col gap-1.5 text-sm font-medium">
              Name
              <input name="name" required className={dashFieldClass} />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium">
              Email
              <input name="email" type="email" required className={dashFieldClass} />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium">
              Interest
              <input name="interest" required placeholder="Villa · Bali" className={dashFieldClass} />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium">
              Budget
              <input name="budget" required placeholder="$750K" className={dashFieldClass} />
            </label>
            <div className="flex items-end">
              <Button type="submit" className="h-10 w-full">
                Save client
              </Button>
            </div>
          </form>
        </Panel>
      )}

      <Panel title="Customer management">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left text-xs text-muted-foreground uppercase">
              <tr>
                <th className="px-5 py-3 font-semibold">Client</th>
                <th className="px-5 py-3 font-semibold">Interest</th>
                <th className="px-5 py-3 font-semibold">Budget</th>
                <th className="px-5 py-3 font-semibold">Stage</th>
                <th className="px-5 py-3 font-semibold">
                  <span className="sr-only">Update stage</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {clients.map((c) => (
                <tr key={c.id}>
                  <td className="px-5 py-3">
                    <p className="font-semibold text-primary">{c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.email}</p>
                  </td>
                  <td className="px-5 py-3">{c.interest}</td>
                  <td className="px-5 py-3 font-medium">{c.budget}</td>
                  <td className="px-5 py-3">
                    <StatusPill tone={TONE[c.stage]}>{c.stage}</StatusPill>
                  </td>
                  <td className="px-5 py-3">
                    <label className="sr-only" htmlFor={`stage-${c.id}`}>
                      Stage for {c.name}
                    </label>
                    <select
                      id={`stage-${c.id}`}
                      value={c.stage}
                      onChange={(e) => setClients((cs) => cs.map((x) => (x.id === c.id ? { ...x, stage: e.target.value as Stage } : x)))}
                      className="h-9 rounded-lg border border-input bg-background px-2"
                    >
                      {STAGES.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel title="Your listings">
        <ul className="divide-y divide-border">
          {listings.map((p) => (
            <li key={p.id} className="flex items-center justify-between gap-4 px-5 py-3 text-sm">
              <Link href={`/properties/${p.id}`} className="font-medium text-primary hover:text-accent">
                {p.title}
              </Link>
              <span className="shrink-0 text-muted-foreground">
                {p.city} · <span className="font-semibold text-primary">{formatPropertyPrice(p, true)}</span>
              </span>
            </li>
          ))}
        </ul>
      </Panel>
    </DashboardShell>
  )
}
