'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Briefcase, Building2, HardHat, KeyRound, LayoutGrid, Tag } from 'lucide-react'
import { useApp } from '@/components/providers/app-provider'
import { cn } from '@/lib/utils'

const NAV = [
  { href: '/dashboard', label: 'Overview', icon: LayoutGrid },
  { href: '/dashboard/seller', label: 'Seller', icon: Tag },
  { href: '/dashboard/agent', label: 'Agent', icon: Briefcase },
  { href: '/dashboard/builder', label: 'Builder', icon: HardHat },
  { href: '/dashboard/management', label: 'Management', icon: KeyRound },
]

export function DashboardShell({
  title,
  description,
  actions,
  children,
}: {
  title: string
  description: string
  actions?: React.ReactNode
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const { user } = useApp()

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav aria-label="Dashboards" className="-mx-1 flex gap-1 overflow-x-auto pb-2">
        {NAV.map((n) => {
          const active = pathname === n.href
          return (
            <Link
              key={n.href}
              href={n.href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium',
                active ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted hover:text-primary',
              )}
            >
              <n.icon className="size-4" aria-hidden="true" />
              {n.label}
            </Link>
          )
        })}
      </nav>
      <div className="mt-6 flex flex-col gap-4 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Building2 className="size-4 text-accent" aria-hidden="true" />
            {user ? `Signed in as ${user.name}` : 'Demo workspace'}
          </p>
          <h1 className="mt-1 text-3xl font-bold text-primary">{title}</h1>
          <p className="mt-1 text-muted-foreground">{description}</p>
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
      <div className="mt-6 flex flex-col gap-6">{children}</div>
    </div>
  )
}

export function StatGrid({ stats }: { stats: { label: string; value: string; hint?: string }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="rounded-2xl border border-border bg-card p-5">
          <dt className="text-sm text-muted-foreground">{s.label}</dt>
          <dd className="mt-2 font-heading text-2xl font-bold text-primary">{s.value}</dd>
          {s.hint && <dd className="mt-1 text-xs text-accent">{s.hint}</dd>}
        </div>
      ))}
    </dl>
  )
}

export function Panel({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-card">
      <header className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
        <h2 className="font-semibold text-primary">{title}</h2>
        {action}
      </header>
      {children}
    </section>
  )
}

export function StatusPill({ tone, children }: { tone: 'good' | 'warn' | 'bad' | 'neutral'; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        'inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold',
        tone === 'good' && 'bg-emerald-100 text-emerald-800',
        tone === 'warn' && 'bg-amber-100 text-amber-800',
        tone === 'bad' && 'bg-red-100 text-red-800',
        tone === 'neutral' && 'bg-muted text-muted-foreground',
      )}
    >
      {children}
    </span>
  )
}

export const dashFieldClass =
  'h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30'
