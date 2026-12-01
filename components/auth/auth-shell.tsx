import Image from 'next/image'
import { BadgeCheck } from 'lucide-react'

export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-16">
      <div className="mx-auto w-full max-w-md">
        <h1 className="text-3xl font-bold text-primary">{title}</h1>
        <p className="mt-2 text-muted-foreground">{subtitle}</p>
        <div className="mt-8">{children}</div>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          Demo mode: any valid email and 8+ character password works.
        </p>
      </div>
      <div className="relative hidden overflow-hidden rounded-3xl lg:block">
        <Image src="/images/villa-dubai.png" alt="" fill sizes="50vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-10 text-primary-foreground">
          <p className="text-2xl font-bold text-balance">
            “We sold our Dubai villa to a buyer in London within three weeks.”
          </p>
          <p className="flex items-center gap-2 text-sm text-primary-foreground/80">
            <BadgeCheck className="size-4 text-accent" aria-hidden="true" />
            Omar Al-Fahim, verified seller
          </p>
        </div>
      </div>
    </div>
  )
}
