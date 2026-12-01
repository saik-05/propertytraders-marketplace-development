import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { BarChart3, Globe2, MessageSquare, ShieldCheck } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Sell your property',
  description: 'List your property on PropertyTraders and reach verified buyers in 40+ countries.',
}

const BENEFITS = [
  { icon: Globe2, title: 'Global reach', body: 'Your listing is shown to buyers in 40+ countries with automatic currency conversion.' },
  { icon: ShieldCheck, title: 'Verified buyers', body: 'Enquiries come from identity-checked buyers and agents only.' },
  { icon: MessageSquare, title: 'One inbox', body: 'Manage every enquiry and viewing request from your seller dashboard.' },
  { icon: BarChart3, title: 'Live analytics', body: 'Track views, saves and enquiries to price your property right.' },
]

export default function SellPage() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-5">
          <p className="text-sm font-semibold tracking-wide text-accent uppercase">Sell with PropertyTraders</p>
          <h1 className="text-4xl leading-tight font-extrabold text-primary md:text-5xl">Sell your property to the world</h1>
          <p className="max-w-lg text-pretty text-muted-foreground">
            Villas, homes, land or commercial space — list in minutes and connect with serious buyers, renters and tenants internationally.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/dashboard/seller?new=1" className={cn(buttonVariants(), 'h-12 bg-accent px-6 text-accent-foreground hover:bg-accent/90')}>
              List a property
            </Link>
            <Link href="/plans" className={cn(buttonVariants({ variant: 'outline' }), 'h-12 px-6')}>
              View selling plans
            </Link>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
          <Image src="/images/house-austin.png" alt="Modern family house listed for sale" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>
      <section aria-label="Benefits" className="border-t border-border bg-secondary/60">
        <ul className="mx-auto grid max-w-7xl gap-4 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {BENEFITS.map((b) => (
            <li key={b.title} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6">
              <b.icon className="size-6 text-accent" aria-hidden="true" />
              <h2 className="font-semibold text-primary">{b.title}</h2>
              <p className="text-sm text-muted-foreground">{b.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
