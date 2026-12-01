'use client'

import Link from 'next/link'
import { Bell, MessageSquare, Sparkles, TrendingDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useApp } from '@/components/providers/app-provider'
import type { AppNotification } from '@/lib/types'
import { cn } from '@/lib/utils'

const ICONS: Record<AppNotification['kind'], React.ComponentType<{ className?: string }>> = {
  match: Sparkles,
  price: TrendingDown,
  message: MessageSquare,
  system: Bell,
}

export function NotificationList() {
  const { notifications, markRead, markAllRead, unreadCount } = useApp()

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{unreadCount} unread</p>
        <Button variant="outline" size="sm" disabled={unreadCount === 0} onClick={markAllRead}>
          Mark all as read
        </Button>
      </div>
      <ul className="mt-4 flex flex-col divide-y divide-border overflow-hidden rounded-2xl border border-border">
        {notifications.map((n) => {
          const Icon = ICONS[n.kind]
          const content = (
            <>
              <span className={cn('grid size-10 shrink-0 place-items-center rounded-full', n.read ? 'bg-muted text-muted-foreground' : 'bg-accent/10 text-accent')}>
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className={cn('text-sm', n.read ? 'font-medium' : 'font-semibold text-primary')}>{n.title}</span>
                <span className="text-sm text-muted-foreground">{n.body}</span>
                <span className="text-xs text-muted-foreground">{n.time}</span>
              </span>
              {!n.read && <span className="mt-2 size-2 shrink-0 rounded-full bg-accent" aria-label="Unread" />}
            </>
          )
          const className = cn('flex w-full items-start gap-4 p-4 text-left transition-colors hover:bg-muted/60', !n.read && 'bg-secondary/50')
          return (
            <li key={n.id}>
              {n.href ? (
                <Link href={n.href} onClick={() => markRead(n.id)} className={className}>
                  {content}
                </Link>
              ) : (
                <button type="button" onClick={() => markRead(n.id)} className={className}>
                  {content}
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
