/**
 * Authentication client boundary.
 *
 * This prototype runs in demo mode: credentials are validated for shape only
 * and the session lives in memory. To go live, replace these functions with
 * Supabase Auth calls (supabase.auth.signUp / signInWithPassword / signOut)
 * and keep the same return types so the UI does not change.
 */
import type { AppUser, UserRole } from '../types'

export interface SignUpInput {
  name: string
  email: string
  password: string
  role: UserRole
}

export interface SignInInput {
  email: string
  password: string
}

export type AuthResult = { ok: true; user: AppUser } | { ok: false; error: string }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function signUp(input: SignUpInput): Promise<AuthResult> {
  await delay(500)
  if (input.name.trim().length < 2) return { ok: false, error: 'Please enter your full name.' }
  if (!EMAIL_PATTERN.test(input.email)) return { ok: false, error: 'Enter a valid email address.' }
  if (input.password.length < 8)
    return { ok: false, error: 'Password must be at least 8 characters.' }
  return {
    ok: true,
    user: { id: crypto.randomUUID(), name: input.name.trim(), email: input.email, role: input.role },
  }
}

export async function signIn(input: SignInInput, role: UserRole = 'customer'): Promise<AuthResult> {
  await delay(500)
  if (!EMAIL_PATTERN.test(input.email)) return { ok: false, error: 'Enter a valid email address.' }
  if (input.password.length < 8)
    return { ok: false, error: 'Password must be at least 8 characters.' }
  const name = input.email.split('@')[0].replace(/[._-]/g, ' ')
  return {
    ok: true,
    user: {
      id: crypto.randomUUID(),
      name: name.replace(/\b\w/g, (c) => c.toUpperCase()),
      email: input.email,
      role,
    },
  }
}
