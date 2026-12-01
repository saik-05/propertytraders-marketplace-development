'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { AppNotification, AppUser, CustomerRequirements } from '@/lib/types'

const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'n1',
    title: 'New match in Dubai',
    body: 'Marina-View Apartment matches 92% of your requirements.',
    time: '12 min ago',
    read: false,
    kind: 'match',
    href: '/properties/pt-1013',
  },
  {
    id: 'n2',
    title: 'Price reduced',
    body: 'Modern Farmhouse in Austin dropped by $25,000.',
    time: '2 hours ago',
    read: false,
    kind: 'price',
    href: '/properties/pt-1003',
  },
  {
    id: 'n3',
    title: 'Message from Priya Mehta',
    body: 'The Bandra flat is available for viewing this Saturday.',
    time: 'Yesterday',
    read: false,
    kind: 'message',
    href: '/properties/pt-1004',
  },
  {
    id: 'n4',
    title: 'Welcome to PropertyTraders',
    body: 'Complete your profile to unlock AI-powered property matching.',
    time: '3 days ago',
    read: true,
    kind: 'system',
    href: '/onboarding',
  },
]

interface AppState {
  user: AppUser | null
  setUser: (user: AppUser | null) => void
  savedIds: string[]
  isSaved: (id: string) => boolean
  toggleSaved: (id: string) => void
  notifications: AppNotification[]
  unreadCount: number
  markRead: (id: string) => void
  markAllRead: () => void
  pushNotification: (n: Omit<AppNotification, 'id' | 'read' | 'time'>) => void
  requirements: CustomerRequirements
  setRequirements: (req: CustomerRequirements) => void
}

const AppContext = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null)
  const [savedIds, setSavedIds] = useState<string[]>(['pt-1002', 'pt-1004'])
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS)
  const [requirements, setRequirements] = useState<CustomerRequirements>({})

  const isSaved = useCallback((id: string) => savedIds.includes(id), [savedIds])

  const toggleSaved = useCallback((id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }, [])

  const markRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }, [])

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }, [])

  const pushNotification = useCallback(
    (n: Omit<AppNotification, 'id' | 'read' | 'time'>) => {
      setNotifications((prev) => [
        { ...n, id: crypto.randomUUID(), read: false, time: 'Just now' },
        ...prev,
      ])
    },
    [],
  )

  const value = useMemo<AppState>(
    () => ({
      user,
      setUser,
      savedIds,
      isSaved,
      toggleSaved,
      notifications,
      unreadCount: notifications.filter((n) => !n.read).length,
      markRead,
      markAllRead,
      pushNotification,
      requirements,
      setRequirements,
    }),
    [user, savedIds, isSaved, toggleSaved, notifications, markRead, markAllRead, pushNotification, requirements],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
