import Image from 'next/image'
import { HeroSearch } from './hero-search'

const STATS = [
  { value: '120K+', label: 'Active listings' },
  { value: '40+', label: 'Countries' },
  { value: '8,500', label: 'Verified agents' },
  { value: '98%', label: 'Response rate' },
]

export function Hero({ countries }: { countries: string[] }) {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src="/images/hero.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/80 via-primary/60 to-primary/85" />
      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 pt-20 pb-16 text-center sm:px-6 md:pt-28 md:pb-24 lg:px-8">
        <p className="rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-white uppercase backdrop-blur">
          The global property marketplace
        </p>
        <h1 className="mt-6 max-w-4xl text-4xl leading-tight font-extrabold text-white sm:text-5xl md:text-6xl">
          Find, sell and lease property anywhere in the world
        </h1>
        <p className="mt-5 max-w-2xl text-pretty text-base text-white/80 md:text-lg">
          Villas in Dubai, flats in Mumbai, offices in Singapore. Connect directly with verified sellers,
          agents and builders — guided by an AI assistant that understands what you need.
        </p>
        <div className="mt-10 w-full flex justify-center">
          <HeroSearch countries={countries} />
        </div>
        <dl className="mt-12 grid w-full max-w-3xl grid-cols-2 gap-6 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col-reverse gap-1">
              <dt className="text-sm text-white/70">{s.label}</dt>
              <dd className="font-heading text-2xl font-bold text-white md:text-3xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
