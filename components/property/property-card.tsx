import Image from 'next/image'
import Link from 'next/link'
import { BadgeCheck, Bath, BedDouble, MapPin, Ruler } from 'lucide-react'
import { SaveButton } from './save-button'
import { formatArea, formatPropertyPrice } from '@/lib/currency'
import { modeLabel, propertyTypeLabel } from '@/lib/constants'
import type { Property } from '@/lib/types'

export function PropertyCard({ property, priority = false }: { property: Property; priority?: boolean }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-xl hover:shadow-primary/5">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex gap-1.5">
          <span className="rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
            {modeLabel(property.mode)}
          </span>
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-primary backdrop-blur">
            {propertyTypeLabel(property.type)}
          </span>
        </div>
        <SaveButton propertyId={property.id} title={property.title} className="absolute top-3 right-3 z-10" />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="font-heading text-xl font-bold text-primary">{formatPropertyPrice(property)}</p>
          {property.listedBy.verified && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-accent">
              <BadgeCheck className="size-3.5" aria-hidden="true" /> Verified
            </span>
          )}
        </div>
        <h3 className="text-base leading-snug font-semibold">
          <Link href={`/properties/${property.id}`} className="after:absolute after:inset-0">
            {property.title}
          </Link>
        </h3>
        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
          {property.location}, {property.city}, {property.country}
        </p>
        <dl className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border pt-3 text-sm text-muted-foreground">
          {property.bedrooms !== undefined && (
            <div className="flex items-center gap-1.5">
              <BedDouble className="size-4" aria-hidden="true" />
              <dt className="sr-only">Bedrooms</dt>
              <dd>{property.bedrooms} bd</dd>
            </div>
          )}
          {property.bathrooms !== undefined && (
            <div className="flex items-center gap-1.5">
              <Bath className="size-4" aria-hidden="true" />
              <dt className="sr-only">Bathrooms</dt>
              <dd>{property.bathrooms} ba</dd>
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <Ruler className="size-4" aria-hidden="true" />
            <dt className="sr-only">Area</dt>
            <dd>{formatArea(property.areaSqm)}</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
