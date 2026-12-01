import type { Metadata } from 'next'
import { Questionnaire } from '@/components/onboarding/questionnaire'
import { getCountries } from '@/lib/services/properties'

export const metadata: Metadata = {
  title: 'Find your match',
  description: 'Answer seven quick questions and get matched with properties worldwide.',
}

export default function OnboardingPage() {
  return <Questionnaire countries={getCountries()} />
}
