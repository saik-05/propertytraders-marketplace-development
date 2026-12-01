import type { Metadata } from 'next'
import { NotificationList } from '@/components/notifications/notification-list'
import { PageHeader } from '@/components/site/page-header'

export const metadata: Metadata = { title: 'Notifications' }

export default function NotificationsPage() {
  return (
    <>
      <PageHeader eyebrow="Activity" title="Notifications" description="New matches, price changes and messages from sellers and agents." />
      <NotificationList />
    </>
  )
}
