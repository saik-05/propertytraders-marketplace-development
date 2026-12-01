import Image from 'next/image'
import Link from 'next/link'
import { Check, MapPin } from 'lucide-react'
import { formatPropertyPrice } from '@/lib/currency'
import type { PropertyMatch } from '@/lib/services/properties'

export function MatchList({ matches }: { matches: PropertyMatch[] }) {
  if (matches.length === 0) {
    return <p className="text-sm text-muted-foreground">No strong matches yet — try widening your budget or location.</p>
  }
  return (
    <ul className="flex flex-col gap-3">
      {matches.map(({ property, score, reasons }) => (
        <li key={property.id}>
          <Link
            href={`/properties/${property.id}`}
            className="flex gap-4 rounded-2xl border border-border bg-card p-3 transition-colors hover:border-accent"
          >
            <div className="relative size-24 shrink-0 overflow-hidden rounded-xl">
              <Image src={property.images[0]} alt="" fill sizes="96px" className="object-cover" />
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <div className="flex items-start justify-between gap-2">
                <p className="truncate font-semibold text-primary">{property.title}</p>
                <span className="shrink-0 rounded-full bg-accent/10 px-2 py-0.5 text-xs font-bold text-accent">
                  {score}% match
                </span>
              </div>
              <p className="flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin className="size-3" aria-hidden="true" /> {property.city}, {property.country}
              </p>
              <p className="text-sm font-bold text-primary">{formatPropertyPrice(property)}</p>
              <ul className="flex flex-wrap gap-x-3 gap-y-0.5">
                {reasons.slice(0, 3).map((r) => (
                  <li key={r} className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Check className="size-3 text-accent" aria-hidden="true" /> {r}
                  </li>
                ))}
              </ul>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}
