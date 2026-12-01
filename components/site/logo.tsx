import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <Link
      href="/"
      className={cn('flex items-center gap-2 font-heading text-lg font-bold tracking-tight', className)}
      aria-label="PropertyTraders home"
    >
      <span
        aria-hidden="true"
        className={cn(
          'grid size-8 place-items-center rounded-lg',
          inverted ? 'bg-white text-primary' : 'bg-primary text-primary-foreground',
        )}
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 11.5 12 4l9 7.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 10v9h12v-9" strokeLinejoin="round" />
          <path d="M10 19v-5h4v5" className="stroke-accent" strokeLinejoin="round" />
        </svg>
      </span>
      <span className={inverted ? 'text-white' : 'text-primary'}>
        Property<span className="text-accent">Traders</span>
      </span>
    </Link>
  )
}
