/**
 * Requirement extraction for the property assistant.
 *
 * Runs locally with keyword rules in this prototype. To connect a real model,
 * move `extractRequirements` behind a Route Handler that calls the AI SDK
 * (`generateObject` with a CustomerRequirements schema) — the chat UI already
 * consumes the same shape.
 */
import { PROPERTY_TYPES } from '../constants'
import type { CustomerRequirements, ListingMode, PropertyType } from '../types'

const CITY_TO_COUNTRY: Record<string, string> = {
  dubai: 'United Arab Emirates',
  'abu dhabi': 'United Arab Emirates',
  london: 'United Kingdom',
  austin: 'United States',
  'new york': 'United States',
  mumbai: 'India',
  bangalore: 'India',
  singapore: 'Singapore',
  tuscany: 'Italy',
  florence: 'Italy',
  sydney: 'Australia',
  toronto: 'Canada',
  bali: 'Indonesia',
  nairobi: 'Kenya',
  'são paulo': 'Brazil',
  'sao paulo': 'Brazil',
}

function parseBudget(text: string): number | undefined {
  const match = text.match(/\$?\s?(\d+(?:[.,]\d+)?)\s?(k|m|million|thousand)?/i)
  if (!match) return undefined
  const n = Number(match[1].replace(',', '.'))
  const unit = match[2]?.toLowerCase()
  if (unit === 'm' || unit === 'million') return n * 1_000_000
  if (unit === 'k' || unit === 'thousand') return n * 1_000
  return n >= 1000 ? n : undefined
}

export function extractRequirements(text: string, countries: string[]): CustomerRequirements {
  const lower = text.toLowerCase()
  const req: CustomerRequirements = {}

  const type = PROPERTY_TYPES.find((t) => lower.includes(t.value) || (t.value === 'commercial' && /office|retail|shop|warehouse/.test(lower)))
  if (type) req.propertyType = type.value as PropertyType

  const mode: ListingMode | undefined = /\brent|renting\b/.test(lower)
    ? 'rent'
    : /\blease|leasing\b/.test(lower)
      ? 'lease'
      : /\bbuy|purchase|own\b/.test(lower)
        ? 'buy'
        : undefined
  if (mode) req.mode = mode

  const country = countries.find((c) => lower.includes(c.toLowerCase()))
  if (country) req.country = country
  for (const [city, c] of Object.entries(CITY_TO_COUNTRY)) {
    if (lower.includes(city)) {
      req.city = city.replace(/\b\w/g, (ch) => ch.toUpperCase())
      req.country ??= c
      break
    }
  }

  if (/budget|under|below|max|\$|usd|million|\dk\b|\dm\b/.test(lower)) {
    const budget = parseBudget(lower)
    if (budget) req.budgetUsd = budget
  }

  if (/\bcash\b/.test(lower)) req.paymentMethod = 'cash'
  else if (/loan|mortgage/.test(lower)) req.paymentMethod = 'loan'
  else if (/credit/.test(lower)) req.paymentMethod = 'credit'

  if (/invest/.test(lower)) req.purpose = 'Investment'
  else if (/holiday|vacation/.test(lower)) req.purpose = 'Holiday home'
  else if (/family|live|home for/.test(lower)) req.purpose = 'Primary residence'
  else if (/business|office/.test(lower)) req.purpose = 'Business premises'

  if (/asap|immediately|now|urgent/.test(lower)) req.timeline = 'Immediately'
  else if (/month/.test(lower)) req.timeline = 'Within 3 months'
  else if (/year/.test(lower)) req.timeline = '6 – 12 months'

  return req
}

export function nextQuestion(req: CustomerRequirements): string | null {
  if (!req.propertyType) return 'What type of property are you after — villa, house, apartment, flat, commercial, land or a plot?'
  if (!req.mode) return 'Are you looking to buy, rent or lease?'
  if (!req.country) return 'Which country or city would you like it in?'
  if (!req.budgetUsd) return 'What is your approximate budget in USD?'
  if (!req.timeline) return 'When are you hoping to move — immediately, in a few months, or later this year?'
  if (!req.paymentMethod) return 'How do you plan to pay: cash, credit or a loan?'
  return null
}
