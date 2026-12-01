'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { DashboardShell, Panel, StatGrid, StatusPill } from './dashboard-shell'
import { formatPrice } from '@/lib/currency'
import type { CurrencyCode } from '@/lib/types'

type RentStatus = 'paid' | 'due' | 'overdue'
type TicketStatus = 'open' | 'in progress' | 'resolved'

const TENANCIES: { id: string; unit: string; tenant: string; rent: number; currency: CurrencyCode; leaseEnd: string; status: RentStatus }[] = [
  { id: 't1', unit: 'Marina Heights 1204, Dubai', tenant: 'Fatima Noor', rent: 14500, currency: 'AED', leaseEnd: 'Mar 2027', status: 'paid' },
  { id: 't2', unit: 'Kensington Flat 3B, London', tenant: 'Oliver Hart', rent: 3200, currency: 'GBP', leaseEnd: 'Aug 2027', status: 'due' },
  { id: 't3', unit: 'Orchard Office 08-11, Singapore', tenant: 'Nexa Labs Pte', rent: 18000, currency: 'SGD', leaseEnd: 'Dec 2028', status: 'overdue' },
  { id: 't4', unit: 'Bandra West 702, Mumbai', tenant: 'Ananya Rao', rent: 95000, currency: 'INR', leaseEnd: 'Jun 2027', status: 'paid' },
]

const TICKETS: { id: string; unit: string; issue: string; priority: 'High' | 'Medium' | 'Low'; status: TicketStatus }[] = [
  { id: 'm1', unit: 'Kensington Flat 3B', issue: 'Boiler not heating water', priority: 'High', status: 'open' },
  { id: 'm2', unit: 'Marina Heights 1204', issue: 'AC servicing', priority: 'Medium', status: 'in progress' },
  { id: 'm3', unit: 'Orchard Office 08-11', issue: 'Replace lobby access card reader', priority: 'Low', status: 'resolved' },
]

const RENT_TONE = { paid: 'good', due: 'warn', overdue: 'bad' } as const
const TICKET_TONE = { open: 'bad', 'in progress': 'warn', resolved: 'good' } as const
const NEXT_STATUS: Record<TicketStatus, TicketStatus> = { open: 'in progress', 'in progress': 'resolved', resolved: 'resolved' }

export function ManagementDashboard() {
  const [tenancies, setTenancies] = useState(TENANCIES)
  const [tickets, setTickets] = useState(TICKETS)
  const collected = tenancies.filter((t) => t.status === 'paid').length

  return (
    <DashboardShell title="Property management" description="Tenants, rent collection and maintenance across your portfolio.">
      <StatGrid
        stats={[
          { label: 'Managed units', value: String(tenancies.length) },
          { label: 'Occupancy', value: '100%' },
          { label: 'Rent collected', value: `${collected}/${tenancies.length}`, hint: 'This month' },
          { label: 'Open tickets', value: String(tickets.filter((t) => t.status !== 'resolved').length) },
        ]}
      />

      <Panel title="Tenancies & rent">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left text-xs text-muted-foreground uppercase">
              <tr>
                <th className="px-5 py-3 font-semibold">Unit</th>
                <th className="px-5 py-3 font-semibold">Tenant</th>
                <th className="px-5 py-3 font-semibold">Monthly rent</th>
                <th className="px-5 py-3 font-semibold">Lease ends</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {tenancies.map((t) => (
                <tr key={t.id}>
                  <td className="px-5 py-3 font-medium text-primary">{t.unit}</td>
                  <td className="px-5 py-3">{t.tenant}</td>
                  <td className="px-5 py-3 font-semibold">{formatPrice(t.rent, t.currency)}</td>
                  <td className="px-5 py-3 text-muted-foreground">{t.leaseEnd}</td>
                  <td className="px-5 py-3">
                    <StatusPill tone={RENT_TONE[t.status]}>{t.status}</StatusPill>
                  </td>
                  <td className="px-5 py-3 text-right">
                    {t.status !== 'paid' && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setTenancies((ts) => ts.map((x) => (x.id === t.id ? { ...x, status: 'paid' } : x)))}
                      >
                        Mark paid
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel title="Maintenance requests">
        <ul className="divide-y divide-border">
          {tickets.map((t) => (
            <li key={t.id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
              <div className="flex-1">
                <p className="font-semibold text-primary">{t.issue}</p>
                <p className="text-sm text-muted-foreground">
                  {t.unit} · {t.priority} priority
                </p>
              </div>
              <StatusPill tone={TICKET_TONE[t.status]}>{t.status}</StatusPill>
              {t.status !== 'resolved' && (
                <Button
                  size="sm"
                  onClick={() => setTickets((ts) => ts.map((x) => (x.id === t.id ? { ...x, status: NEXT_STATUS[x.status] } : x)))}
                >
                  {t.status === 'open' ? 'Start work' : 'Resolve'}
                </Button>
              )}
            </li>
          ))}
        </ul>
      </Panel>
    </DashboardShell>
  )
}
