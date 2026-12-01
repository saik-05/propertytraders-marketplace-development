import Link from 'next/link'
import { Logo } from './logo'

const COLUMNS = [
  {
    title: 'Marketplace',
    links: [
      { label: 'Buy property', href: '/properties?mode=buy' },
      { label: 'Rent property', href: '/properties?mode=rent' },
      { label: 'Lease commercial', href: '/properties?mode=lease&type=commercial' },
      { label: 'Sell your property', href: '/sell' },
    ],
  },
  {
    title: 'For professionals',
    links: [
      { label: 'Seller dashboard', href: '/dashboard/seller' },
      { label: 'Agent dashboard', href: '/dashboard/agent' },
      { label: 'Builder projects', href: '/dashboard/builder' },
      { label: 'Property management', href: '/dashboard/management' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'AI property assistant', href: '/assistant' },
      { label: 'Buying & selling plans', href: '/plans' },
      { label: 'Insurance marketplace', href: '/insurance' },
      { label: 'Find my match', href: '/onboarding' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_repeat(3,1fr)] lg:px-8">
        <div className="flex flex-col gap-4">
          <Logo inverted />
          <p className="max-w-xs text-sm leading-relaxed text-primary-foreground/70">
            The global marketplace for buying, selling, renting and leasing property — trusted by
            customers, agents and builders in 40+ countries.
          </p>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h2 className="text-sm font-semibold">{col.title}</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-primary-foreground/60 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 PropertyTraders Global Ltd. All rights reserved.</p>
          <p>Prices shown in local currency. Indicative USD conversions for search only.</p>
        </div>
      </div>
    </footer>
  )
}
