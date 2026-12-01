'use client'

import { useState } from 'react'
import { CheckCircle2, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useApp } from '@/components/providers/app-provider'

const fieldClass =
  'w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30'

export function ContactSeller({
  propertyTitle,
  sellerName,
  phone,
}: {
  propertyTitle: string
  sellerName: string
  phone: string
}) {
  const { user, pushNotification } = useApp()
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [showPhone, setShowPhone] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')
    await new Promise((r) => setTimeout(r, 600))
    setStatus('sent')
    pushNotification({
      title: 'Enquiry sent',
      body: `${sellerName} received your message about ${propertyTitle}.`,
      kind: 'message',
    })
  }

  if (status === 'sent') {
    return (
      <div className="mt-5 flex flex-col items-center gap-2 rounded-xl bg-accent/10 p-6 text-center" role="status">
        <CheckCircle2 className="size-8 text-accent" aria-hidden="true" />
        <p className="font-semibold text-primary">Message sent</p>
        <p className="text-sm text-muted-foreground">{sellerName} will get back to you shortly.</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="mt-5 flex flex-col gap-3">
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Full name
        <input name="name" required autoComplete="name" defaultValue={user?.name} className={fieldClass} />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Email
        <input name="email" type="email" required autoComplete="email" defaultValue={user?.email} className={fieldClass} />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Message
        <textarea
          name="message"
          required
          rows={4}
          defaultValue={`Hi ${sellerName.split(' ')[0]}, I'm interested in "${propertyTitle}". Is it still available for a viewing?`}
          className={fieldClass}
        />
      </label>
      <Button type="submit" disabled={status === 'sending'} className="h-11 bg-accent text-accent-foreground hover:bg-accent/90">
        {status === 'sending' ? 'Sending…' : 'Contact seller'}
      </Button>
      <Button type="button" variant="outline" className="h-11 gap-2" onClick={() => setShowPhone(true)}>
        <Phone className="size-4" aria-hidden="true" />
        {showPhone ? phone : 'Show phone number'}
      </Button>
    </form>
  )
}
