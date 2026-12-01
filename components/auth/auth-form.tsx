'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Briefcase, HardHat, KeyRound, Tag, UserRound } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useApp } from '@/components/providers/app-provider'
import { signIn, signUp } from '@/lib/auth/client'
import { ROLE_HOME, USER_ROLES } from '@/lib/constants'
import type { UserRole } from '@/lib/types'
import { cn } from '@/lib/utils'

const ROLE_ICONS: Record<UserRole, React.ComponentType<{ className?: string }>> = {
  customer: UserRound,
  seller: Tag,
  agent: Briefcase,
  builder: HardHat,
  business: KeyRound,
}

const fieldClass =
  'h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30'

export function AuthForm({ mode }: { mode: 'login' | 'signup' }) {
  const router = useRouter()
  const { setUser } = useApp()
  const [role, setRole] = useState<UserRole>('customer')
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setPending(true)
    setError(null)
    const email = String(form.get('email') ?? '')
    const password = String(form.get('password') ?? '')
    const result =
      mode === 'signup'
        ? await signUp({ name: String(form.get('name') ?? ''), email, password, role })
        : await signIn({ email, password }, role)
    setPending(false)
    if (!result.ok) {
      setError(result.error)
      return
    }
    setUser(result.user)
    router.push(ROLE_HOME[result.user.role])
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate>
      <fieldset>
        <legend className="text-sm font-medium">{mode === 'signup' ? 'I am joining as a' : 'Sign in as'}</legend>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {USER_ROLES.map((r) => {
            const Icon = ROLE_ICONS[r.value]
            const active = role === r.value
            return (
              <label
                key={r.value}
                className={cn(
                  'flex cursor-pointer flex-col gap-1.5 rounded-xl border p-3 text-sm transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/30',
                  active ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted',
                )}
              >
                <input
                  type="radio"
                  name="role"
                  value={r.value}
                  checked={active}
                  onChange={() => setRole(r.value)}
                  className="sr-only"
                />
                <Icon className={cn('size-4', active ? 'text-accent' : 'text-muted-foreground')} />
                <span className="font-semibold text-primary">{r.label}</span>
              </label>
            )
          })}
        </div>
      </fieldset>

      {mode === 'signup' && (
        <label className="flex flex-col gap-1.5 text-sm font-medium">
          Full name
          <input name="name" required autoComplete="name" className={fieldClass} placeholder="Alex Morgan" />
        </label>
      )}
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Email
        <input name="email" type="email" required autoComplete="email" className={fieldClass} placeholder="you@company.com" />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Password
        <input
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
          className={fieldClass}
          placeholder="At least 8 characters"
        />
      </label>

      {error && (
        <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {error}
        </p>
      )}

      <Button type="submit" disabled={pending} className="h-11 text-sm">
        {pending ? 'Please wait…' : mode === 'signup' ? 'Create account' : 'Log in'}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        {mode === 'signup' ? 'Already have an account? ' : 'New to PropertyTraders? '}
        <Link href={mode === 'signup' ? '/login' : '/signup'} className="font-semibold text-primary hover:text-accent">
          {mode === 'signup' ? 'Log in' : 'Create an account'}
        </Link>
      </p>
    </form>
  )
}
