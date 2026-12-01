import Link from 'next/link'
import { ArrowRight, Briefcase, HardHat, KeyRound, Tag, UserRound } from 'lucide-react'

const AUDIENCES = [
  {
    icon: UserRound,
    title: 'Customers',
    body: 'Search, save and compare properties to buy, rent or lease — with AI-powered matching.',
    href: '/onboarding',
    cta: 'Find my match',
  },
  {
    icon: Tag,
    title: 'Sellers',
    body: 'List property in minutes, manage enquiries and track views from one dashboard.',
    href: '/dashboard/seller',
    cta: 'Seller dashboard',
  },
  {
    icon: Briefcase,
    title: 'Agents',
    body: 'Manage multiple listings, nurture leads and close deals across markets.',
    href: '/dashboard/agent',
    cta: 'Agent dashboard',
  },
  {
    icon: HardHat,
    title: 'Builders',
    body: 'Showcase new developments, unit availability and construction progress.',
    href: '/dashboard/builder',
    cta: 'Builder projects',
  },
  {
    icon: KeyRound,
    title: 'Business owners',
    body: 'Run rental portfolios: tenants, rent collection and maintenance in one place.',
    href: '/dashboard/management',
    cta: 'Manage properties',
  },
]

export function AudienceSection() {
  return (
    <section aria-labelledby="audience-heading" className="border-y border-border bg-secondary/60">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="flex max-w-2xl flex-col gap-2">
          <p className="text-sm font-semibold tracking-wide text-accent uppercase">Built for everyone in property</p>
          <h2 id="audience-heading" className="text-3xl font-bold text-primary">
            One platform, five ways to work
          </h2>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {AUDIENCES.map((a) => (
            <li key={a.title} className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6">
              <span className="grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground">
                <a.icon className="size-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-semibold text-primary">{a.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{a.body}</p>
              </div>
              <Link
                href={a.href}
                className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
              >
                {a.cta} <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
