import type { Metadata } from 'next'
import { AssistantChat } from '@/components/assistant/assistant-chat'
import { getCountries } from '@/lib/services/properties'

export const metadata: Metadata = {
  title: 'AI property assistant',
  description: 'Chat with the PropertyTraders AI assistant to describe your needs and get matched properties.',
}

export default function AssistantPage() {
  return <AssistantChat countries={getCountries()} />
}
