import type { Metadata } from 'next'
import { PageHeader } from '@/components/site/page-header'
import { PlansView } from '@/components/plans/plans-view'

export const metadata: Metadata = {
  title: 'Buying & selling plans',
  description: 'Step-by-step buying and selling plans with expert support for every stage.',
}

export default function PlansPage() {
  return (
    <>
      <PageHeader
        eyebrow="Guided journeys"
        title="Buying & selling plans"
        description="A clear roadmap from first search to final handover, with the right level of expert support for you."
      />
      <PlansView />
    </>
  )
}
