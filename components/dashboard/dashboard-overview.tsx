'use client'

import Link from 'next/link'
import { ArrowRight, Briefcase, HardHat, KeyRound, Tag, UserRound } from 'lucide-react'
import { DashboardShell } from './dashboard-shell'
import { useApp } from '@/components/providers/app-provider'
import { cn } from '@/lib/utils'

const CARDS = [
  { role: 'customer', href: '/onboarding', icon: UserRound, title: 'Customer', body: 'Complete your requirements, view matches and manage saved properties.' },
  { role: 'seller', href: '/dashboard/seller', icon: Tag, title: 'Seller dashboard', body: 'Create listings, track views and respond to buyer enquiries.' },
  { role: 'agent', href: '/dashboard/agent', icon: Briefcase, title: 'Agent dashboard', body: 'Manage client listings and your customer pipeline.' },
  { role: 'builder', href: '/dashboard/builder', icon: HardHat, title: 'Builder projects', body: 'Track development progress, milestones and unit sales.' },
  { role: 'business', href: '/dashboard/management', icon: KeyRound, title: 'Property management', body: 'Tenants, rent collection and maintenance in one place.' },
] as const

export function DashboardOverview() {
  const { user } = useApp()
  return (
    <DashboardShell title="Your workspace" description="Jump into the tools for your role. All dashboards are available in demo mode.">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CARDS.map((c) => {
          const mine = user?.role === c.role
          return (
            <li key={c.role}>
              <Link
                href={c.href}
                className={cn(
                  'group flex h-full flex-col gap-3 rounded-2xl border p-6 transition-colors hover:border-accent',
                  mine ? 'border-primary bg-primary/5' : 'border-border',
                )}
              >
                <c.icon className="size-6 text-accent" aria-hidden="true" />
                <h2 className="flex items-center gap-2 font-semibold text-primary">
                  {c.title}
                  {mine && <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold text-accent-foreground uppercase">Your role</span>}
                </h2>
                <p className="text-sm text-muted-foreground">{c.body}</p>
                <span className="mt-auto flex items-center gap-1 text-sm font-semibold text-primary group-hover:text-accent">
                  Open <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </DashboardShell>
  )
}
