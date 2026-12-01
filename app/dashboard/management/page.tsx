import type { Metadata } from 'next'
import { ManagementDashboard } from '@/components/dashboard/management-dashboard'

export const metadata: Metadata = { title: 'Property management' }

export default function ManagementPage() {
  return <ManagementDashboard />
}
