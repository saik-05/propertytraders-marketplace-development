import type { Metadata } from 'next'
import { AgentDashboard } from '@/components/dashboard/agent-dashboard'
import { getAllProperties } from '@/lib/services/properties'

export const metadata: Metadata = { title: 'Agent dashboard' }

export default function AgentPage() {
  const listings = getAllProperties().filter((p) => p.listedBy.role === 'agent')
  return <AgentDashboard listings={listings.length ? listings : getAllProperties().slice(0, 4)} />
}
