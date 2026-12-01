'use client'

import Image from 'next/image'
import { useState } from 'react'
import { CheckCircle2, Circle } from 'lucide-react'
import { DashboardShell, Panel, StatGrid, StatusPill } from './dashboard-shell'
import { cn } from '@/lib/utils'

interface Project {
  id: string
  name: string
  location: string
  image: string
  units: number
  sold: number
  completion: string
  milestones: { label: string; done: boolean }[]
}

const SEED: Project[] = [
  {
    id: 'p1',
    name: 'Harbourfront Towers',
    location: 'Toronto, Canada',
    image: '/images/project-toronto.png',
    units: 240,
    sold: 168,
    completion: 'Q3 2027',
    milestones: [
      { label: 'Permits approved', done: true },
      { label: 'Foundation', done: true },
      { label: 'Structure to level 30', done: true },
      { label: 'Facade & glazing', done: false },
      { label: 'Interiors', done: false },
      { label: 'Handover', done: false },
    ],
  },
  {
    id: 'p2',
    name: 'Coastal Plots Phase II',
    location: 'Sydney, Australia',
    image: '/images/plot-sydney.png',
    units: 60,
    sold: 41,
    completion: 'Q1 2027',
    milestones: [
      { label: 'Land subdivision', done: true },
      { label: 'Roads & utilities', done: true },
      { label: 'Landscaping', done: false },
      { label: 'Title registration', done: false },
    ],
  },
  {
    id: 'p3',
    name: 'Palm Crest Villas',
    location: 'Dubai, UAE',
    image: '/images/villa-dubai.png',
    units: 32,
    sold: 30,
    completion: 'Q4 2026',
    milestones: [
      { label: 'Permits approved', done: true },
      { label: 'Construction', done: true },
      { label: 'Fit-out', done: true },
      { label: 'Snagging', done: true },
      { label: 'Handover', done: false },
    ],
  },
]

export function BuilderDashboard() {
  const [projects, setProjects] = useState(SEED)
  const totalUnits = projects.reduce((s, p) => s + p.units, 0)
  const totalSold = projects.reduce((s, p) => s + p.sold, 0)

  function toggle(projectId: string, index: number) {
    setProjects((ps) =>
      ps.map((p) =>
        p.id === projectId ? { ...p, milestones: p.milestones.map((m, i) => (i === index ? { ...m, done: !m.done } : m)) } : p,
      ),
    )
  }

  return (
    <DashboardShell title="Builder projects" description="Track construction progress, milestones and unit sales across developments.">
      <StatGrid
        stats={[
          { label: 'Active projects', value: String(projects.length) },
          { label: 'Total units', value: String(totalUnits) },
          { label: 'Units sold', value: String(totalSold), hint: `${Math.round((totalSold / totalUnits) * 100)}% sell-through` },
          { label: 'Pipeline value', value: '$412M' },
        ]}
      />
      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((p) => {
          const done = p.milestones.filter((m) => m.done).length
          const progress = Math.round((done / p.milestones.length) * 100)
          const salesPct = Math.round((p.sold / p.units) * 100)
          return (
            <Panel key={p.id} title={p.name} action={<StatusPill tone={progress === 100 ? 'good' : 'warn'}>{progress === 100 ? 'Complete' : 'In progress'}</StatusPill>}>
              <div className="relative aspect-[16/9]">
                <Image src={p.image} alt={`${p.name} development`} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-col gap-4 p-5">
                <p className="text-sm text-muted-foreground">
                  {p.location} · Completion {p.completion}
                </p>
                {[
                  { label: 'Construction', value: progress },
                  { label: `Sales (${p.sold}/${p.units} units)`, value: salesPct },
                ].map((bar) => (
                  <div key={bar.label}>
                    <div className="flex justify-between text-xs font-medium">
                      <span>{bar.label}</span>
                      <span className="text-primary">{bar.value}%</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-label={bar.label} aria-valuenow={bar.value} aria-valuemin={0} aria-valuemax={100}>
                      <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${bar.value}%` }} />
                    </div>
                  </div>
                ))}
                <ul className="flex flex-col gap-1">
                  {p.milestones.map((m, i) => (
                    <li key={m.label}>
                      <button
                        type="button"
                        onClick={() => toggle(p.id, i)}
                        aria-pressed={m.done}
                        className="flex w-full items-center gap-2 rounded-md px-1 py-1 text-left text-sm hover:bg-muted"
                      >
                        {m.done ? <CheckCircle2 className="size-4 text-accent" aria-hidden="true" /> : <Circle className="size-4 text-muted-foreground" aria-hidden="true" />}
                        <span className={cn(m.done ? 'text-primary' : 'text-muted-foreground')}>{m.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </Panel>
          )
        })}
      </div>
    </DashboardShell>
  )
}
