import Link from 'next/link'
import { ClipboardList, ShieldCheck } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function ServicesSection() {
  return (
    <section aria-label="Services" className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-20 lg:px-8">
      <div className="flex flex-col gap-4 rounded-3xl border border-border p-8">
        <span className="grid size-12 place-items-center rounded-xl bg-accent/10 text-accent">
          <ClipboardList className="size-6" aria-hidden="true" />
        </span>
        <h2 className="text-2xl font-bold text-primary">Buying & selling plans</h2>
        <p className="text-pretty text-muted-foreground">
          Step-by-step guidance from first viewing to final handover — with document checklists,
          legal support and premium listing boosts for sellers.
        </p>
        <Link href="/plans" className={cn(buttonVariants(), 'mt-auto h-11 w-fit px-5')}>
          Explore plans
        </Link>
      </div>
      <div className="flex flex-col gap-4 rounded-3xl border border-border p-8">
        <span className="grid size-12 place-items-center rounded-xl bg-accent/10 text-accent">
          <ShieldCheck className="size-6" aria-hidden="true" />
        </span>
        <h2 className="text-2xl font-bold text-primary">Insurance marketplace</h2>
        <p className="text-pretty text-muted-foreground">
          Compare home, landlord, title and mortgage protection cover from trusted insurers — and get
          a quote in under two minutes.
        </p>
        <Link href="/insurance" className={cn(buttonVariants(), 'mt-auto h-11 w-fit px-5')}>
          Compare insurance
        </Link>
      </div>
    </section>
  )
}
