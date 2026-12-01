import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BadgeCheck, Bath, BedDouble, CalendarDays, Check, ChevronLeft, MapPin, Ruler } from 'lucide-react'
import { PropertyGallery } from '@/components/property/property-gallery'
import { ContactSeller } from '@/components/property/contact-seller'
import { SaveButton } from '@/components/property/save-button'
import { PropertyCard } from '@/components/property/property-card'
import { formatArea, formatPrice, formatPropertyPrice, toUsd } from '@/lib/currency'
import { modeLabel, propertyTypeLabel } from '@/lib/constants'
import { getAllProperties, getPropertyById } from '@/lib/services/properties'

export function generateStaticParams() {
  return getAllProperties().map((p) => ({ id: p.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const property = getPropertyById(id)
  if (!property) return { title: 'Property not found' }
  return {
    title: property.title,
    description: `${property.title} in ${property.city}, ${property.country}. ${formatPropertyPrice(property)}.`,
  }
}

export default async function PropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const property = getPropertyById(id)
  if (!property) notFound()

  const similar = getAllProperties()
    .filter((p) => p.id !== property.id && (p.type === property.type || p.country === property.country))
    .slice(0, 3)

  const facts = [
    property.bedrooms !== undefined && { icon: BedDouble, label: 'Bedrooms', value: property.bedrooms },
    property.bathrooms !== undefined && { icon: Bath, label: 'Bathrooms', value: property.bathrooms },
    { icon: Ruler, label: 'Area', value: formatArea(property.areaSqm) },
    property.yearBuilt && { icon: CalendarDays, label: 'Year built', value: property.yearBuilt },
  ].filter(Boolean) as { icon: typeof Ruler; label: string; value: string | number }[]

  const { lat, lng } = property.coordinates
  const bbox = `${lng - 0.02},${lat - 0.012},${lng + 0.02},${lat + 0.012}`

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/properties"
        className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary"
      >
        <ChevronLeft className="size-4" aria-hidden="true" /> Back to search
      </Link>

      <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
              {modeLabel(property.mode)}
            </span>
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
              {propertyTypeLabel(property.type)}
            </span>
          </div>
          <h1 className="mt-3 text-3xl font-bold text-primary md:text-4xl">{property.title}</h1>
          <p className="mt-2 flex items-center gap-1.5 text-muted-foreground">
            <MapPin className="size-4" aria-hidden="true" />
            {property.location}, {property.city}, {property.country}
          </p>
        </div>
        <div className="flex flex-col items-start gap-2 md:items-end">
          <p className="font-heading text-3xl font-extrabold text-primary">{formatPropertyPrice(property)}</p>
          {property.currency !== 'USD' && (
            <p className="text-sm text-muted-foreground">
              ≈ {formatPrice(toUsd(property.price, property.currency), 'USD')}
              {property.pricePeriod ? ` / ${property.pricePeriod}` : ''}
            </p>
          )}
          <SaveButton propertyId={property.id} title={property.title} withLabel />
        </div>
      </div>

      <div className="mt-6">
        <PropertyGallery images={property.images} title={property.title} />
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="flex flex-col gap-10">
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col gap-1 rounded-2xl border border-border p-4">
                <f.icon className="size-5 text-accent" aria-hidden="true" />
                <dt className="mt-1 text-xs text-muted-foreground">{f.label}</dt>
                <dd className="font-heading text-lg font-bold text-primary">{f.value}</dd>
              </div>
            ))}
          </dl>

          <section aria-labelledby="desc-heading">
            <h2 id="desc-heading" className="text-xl font-bold text-primary">
              About this property
            </h2>
            <p className="mt-3 leading-relaxed text-pretty text-muted-foreground">{property.description}</p>
          </section>

          <section aria-labelledby="features-heading">
            <h2 id="features-heading" className="text-xl font-bold text-primary">
              Features & amenities
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {property.features.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm">
                  <span className="grid size-6 place-items-center rounded-full bg-accent/10 text-accent">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="location-heading">
            <h2 id="location-heading" className="text-xl font-bold text-primary">
              Location
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {property.location}, {property.city}, {property.country}
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-border">
              <iframe
                title={`Map showing ${property.title}`}
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`}
                className="h-80 w-full"
                loading="lazy"
              />
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-border p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-full bg-primary font-heading font-bold text-primary-foreground">
                {property.listedBy.name
                  .split(' ')
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join('')}
              </span>
              <div>
                <p className="flex items-center gap-1 font-semibold text-primary">
                  {property.listedBy.name}
                  {property.listedBy.verified && (
                    <BadgeCheck className="size-4 text-accent" aria-label="Verified" />
                  )}
                </p>
                <p className="text-xs text-muted-foreground capitalize">
                  {property.listedBy.role}
                  {property.listedBy.company ? ` · ${property.listedBy.company}` : ''}
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Typically responds {property.listedBy.responseTime}</p>
            <ContactSeller propertyTitle={property.title} sellerName={property.listedBy.name} phone={property.listedBy.phone} />
          </div>
        </aside>
      </div>

      {similar.length > 0 && (
        <section aria-labelledby="similar-heading" className="mt-16">
          <h2 id="similar-heading" className="text-2xl font-bold text-primary">
            Similar properties
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
