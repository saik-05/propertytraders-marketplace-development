import type { Metadata } from 'next'
import { BuilderDashboard } from '@/components/dashboard/builder-dashboard'

export const metadata: Metadata = { title: 'Builder projects' }

export default function BuilderPage() {
  return <BuilderDashboard />
}
