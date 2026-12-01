import type { Metadata } from 'next'
import { SavedList } from '@/components/saved/saved-list'
import { PageHeader } from '@/components/site/page-header'
import { getAllProperties } from '@/lib/services/properties'

export const metadata: Metadata = { title: 'Saved properties' }

export default function SavedPage() {
  return (
    <>
      <PageHeader eyebrow="Your shortlist" title="Saved properties" description="Compare the homes and spaces you love. Tap the heart on any listing to add it here." />
      <SavedList properties={getAllProperties()} />
    </>
  )
}
