'use client'

import { Heart } from 'lucide-react'
import { useApp } from '@/components/providers/app-provider'
import { cn } from '@/lib/utils'

export function SaveButton({
  propertyId,
  title,
  className,
  withLabel = false,
}: {
  propertyId: string
  title: string
  className?: string
  withLabel?: boolean
}) {
  const { isSaved, toggleSaved } = useApp()
  const saved = isSaved(propertyId)

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggleSaved(propertyId)
      }}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${title} from saved` : `Save ${title}`}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full transition-colors',
        withLabel
          ? 'h-10 border border-border bg-background px-4 text-sm font-medium hover:bg-muted'
          : 'size-9 bg-white/90 text-primary shadow-sm backdrop-blur hover:bg-white',
        className,
      )}
    >
      <Heart
        className={cn('size-4', saved && 'fill-accent text-accent')}
        aria-hidden="true"
      />
      {withLabel && (saved ? 'Saved' : 'Save')}
    </button>
  )
}
