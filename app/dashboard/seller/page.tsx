import type { Metadata } from 'next'
import { SellerDashboard } from '@/components/dashboard/seller-dashboard'
import { getAllProperties } from '@/lib/services/properties'

export const metadata: Metadata = { title: 'Seller dashboard' }

export default async function SellerPage({ searchParams }: { searchParams: Promise<{ new?: string }> }) {
  const { new: openNew } = await searchParams
  const seed = getAllProperties().slice(0, 3)
  return <SellerDashboard seed={seed} startWithForm={openNew === '1'} />
}
