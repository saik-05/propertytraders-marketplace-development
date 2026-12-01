'use client'

import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { Suspense, useState } from 'react'
import { Bell, Heart, LayoutDashboard, LogOut, Menu, Sparkles, X } from 'lucide-react'
import { Logo } from './logo'
import { useApp } from '@/components/providers/app-provider'
import { buttonVariants } from '@/components/ui/button'
import { ROLE_HOME, USER_ROLES } from '@/lib/constants'
import { cn } from '@/lib/utils'

const NAV = [
  { label: 'Buy', href: '/properties?mode=buy', match: 'buy' },
  { label: 'Sell', href: '/sell', match: 'sell' },
  { label: 'Rent', href: '/properties?mode=rent', match: 'rent' },
  { label: 'Lease', href: '/properties?mode=lease', match: 'lease' },
  { label: 'Plans', href: '/plans', match: 'plans' },
  { label: 'Insurance', href: '/insurance', match: 'insurance' },
]

function NavLinks({ onNavigate, vertical }: { onNavigate?: () => void; vertical?: boolean }) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const mode = pathname === '/properties' ? searchParams.get('mode') : null

  return (
    <>
      {NAV.map((item) => {
        const active =
          mode === item.match || (!['buy', 'rent', 'lease'].includes(item.match) && pathname.startsWith(`/${item.match}`))
        return (
          <Link
            key={item.label}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'rounded-md px-3 py-2 text-sm font-medium transition-colors',
              vertical && 'text-base',
              active ? 'bg-secondary text-primary' : 'text-muted-foreground hover:text-primary',
            )}
          >
            {item.label}
          </Link>
        )
      })}
    </>
  )
}

export function SiteHeader() {
  const { user, setUser, savedIds, unreadCount } = useApp()
  const [open, setOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const router = useRouter()

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label="Primary" className="ml-6 hidden items-center gap-1 lg:flex">
          <Suspense>
            <NavLinks />
          </Suspense>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <Link
            href="/assistant"
            className={cn(
              buttonVariants({ variant: 'ghost' }),
              'hidden h-9 gap-1.5 px-3 text-primary md:inline-flex',
            )}
          >
            <Sparkles className="size-4 text-accent" aria-hidden="true" />
            AI Assistant
          </Link>
          <Link
            href="/saved"
            aria-label={`Saved properties (${savedIds.length})`}
            className={cn(buttonVariants({ variant: 'ghost', size: 'icon-lg' }), 'relative')}
          >
            <Heart className="size-5" aria-hidden="true" />
            {savedIds.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 grid min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] font-semibold text-accent-foreground">
                {savedIds.length}
              </span>
            )}
          </Link>
          <Link
            href="/notifications"
            aria-label={`Notifications (${unreadCount} unread)`}
            className={cn(buttonVariants({ variant: 'ghost', size: 'icon-lg' }), 'relative')}
          >
            <Bell className="size-5" aria-hidden="true" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 grid min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
                {unreadCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="relative hidden md:block">
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                className="ml-2 flex items-center gap-2 rounded-full border border-border py-1 pr-3 pl-1 text-sm font-medium hover:bg-muted"
              >
                <span className="grid size-7 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                  {user.name.slice(0, 1).toUpperCase()}
                </span>
                {user.name.split(' ')[0]}
              </button>
              {menuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-56 rounded-xl border border-border bg-popover p-1.5 shadow-lg"
                >
                  <div className="px-3 py-2">
                    <p className="text-sm font-semibold">{user.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {USER_ROLES.find((r) => r.value === user.role)?.label} account
                    </p>
                  </div>
                  <Link
                    role="menuitem"
                    href={ROLE_HOME[user.role] === '/onboarding' ? '/dashboard' : ROLE_HOME[user.role]}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted"
                  >
                    <LayoutDashboard className="size-4" aria-hidden="true" /> Dashboard
                  </Link>
                  <button
                    role="menuitem"
                    type="button"
                    onClick={() => {
                      setUser(null)
                      setMenuOpen(false)
                      router.push('/')
                    }}
                    className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted"
                  >
                    <LogOut className="size-4" aria-hidden="true" /> Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden items-center gap-1 md:flex">
              <Link href="/login" className={cn(buttonVariants({ variant: 'ghost' }), 'ml-1 h-9 px-3')}>
                Log in
              </Link>
              <Link href="/signup" className={cn(buttonVariants(), 'h-9 px-4')}>
                Get started
              </Link>
            </div>
          )}

          <button
            type="button"
            className={cn(buttonVariants({ variant: 'ghost', size: 'icon-lg' }), 'lg:hidden')}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border bg-background lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
            <Suspense>
              <NavLinks vertical onNavigate={() => setOpen(false)} />
            </Suspense>
            <Link
              href="/assistant"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-md px-3 py-2 text-base font-medium text-primary"
            >
              <Sparkles className="size-4 text-accent" aria-hidden="true" /> AI Assistant
            </Link>
            <Link
              href="/dashboard"
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2 text-base font-medium text-muted-foreground"
            >
              Dashboards
            </Link>
            {!user && (
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className={cn(buttonVariants({ variant: 'outline' }), 'h-10')}
                >
                  Log in
                </Link>
                <Link href="/signup" onClick={() => setOpen(false)} className={cn(buttonVariants(), 'h-10')}>
                  Get started
                </Link>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  )
}
