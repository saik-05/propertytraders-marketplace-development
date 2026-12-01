import type { Metadata } from 'next'
import { PageHeader } from '@/components/site/page-header'
import { InsuranceMarketplace } from '@/components/insurance/insurance-marketplace'

export const metadata: Metadata = {
  title: 'Insurance marketplace',
  description: 'Compare home, landlord, title and mortgage protection insurance from trusted providers.',
}

export default function InsurancePage() {
  return (
    <>
      <PageHeader
        eyebrow="Protect your investment"
        title="Insurance marketplace"
        description="Compare cover from trusted insurers worldwide and request a quote in minutes."
      />
      <InsuranceMarketplace />
    </>
  )
}
