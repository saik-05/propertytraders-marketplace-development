import type { Metadata } from 'next'
import { AuthForm } from '@/components/auth/auth-form'
import { AuthShell } from '@/components/auth/auth-shell'

export const metadata: Metadata = { title: 'Create your account' }

export default function SignupPage() {
  return (
    <AuthShell
      title="Create your account"
      subtitle="Join the global marketplace as a customer, seller, agent, builder or business owner."
    >
      <AuthForm mode="signup" />
    </AuthShell>
  )
}
