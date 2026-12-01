/**
 * Property data access layer. Every page reads listings through these
 * functions, so swapping the in-memory sample data for Supabase/PostgreSQL
 * queries only requires changing this file.
 */
import { PROPERTIES } from '../data/properties'
import { toUsd } from '../currency'
import type { CustomerRequirements, Property, PropertyFilters } from '../types'

export function getAllProperties(): Property[] {
  return PROPERTIES
}

export function getPropertyById(id: string): Property | undefined {
  return PROPERTIES.find((p) => p.id === id)
}

export function getFeaturedProperties(limit = 6): Property[] {
  return PROPERTIES.filter((p) => p.featured).slice(0, limit)
}

export function getCountries(): string[] {
  return Array.from(new Set(PROPERTIES.map((p) => p.country))).sort()
}

export function getCities(country?: string): string[] {
  return Array.from(
    new Set(PROPERTIES.filter((p) => !country || p.country === country).map((p) => p.city)),
  ).sort()
}

export function filterProperties(list: Property[], filters: PropertyFilters): Property[] {
  const q = filters.q?.trim().toLowerCase()
  return list.filter((p) => {
    if (filters.mode && p.mode !== filters.mode) return false
    if (filters.type && p.type !== filters.type) return false
    if (filters.country && p.country !== filters.country) return false
    if (filters.city && p.city !== filters.city) return false
    if (filters.bedrooms && (p.bedrooms ?? 0) < filters.bedrooms) return false
    const usd = toUsd(p.price, p.currency)
    if (filters.minPriceUsd && usd < filters.minPriceUsd) return false
    if (filters.maxPriceUsd && usd > filters.maxPriceUsd) return false
    if (q) {
      const haystack = `${p.title} ${p.location} ${p.city} ${p.country}`.toLowerCase()
      if (!haystack.includes(q)) return false
    }
    return true
  })
}

export interface PropertyMatch {
  property: Property
  score: number
  reasons: string[]
}

/**
 * Rule-based requirement matching. Designed to be replaced by an
 * AI-powered ranking (e.g. AI SDK + embeddings) without changing callers.
 */
export function matchProperties(req: CustomerRequirements, limit = 4): PropertyMatch[] {
  return PROPERTIES.map((property) => {
    let score = 0
    const reasons: string[] = []
    if (req.propertyType && property.type === req.propertyType) {
      score += 35
      reasons.push('Matches property type')
    }
    if (req.mode && property.mode === req.mode) {
      score += 20
      reasons.push(req.mode === 'buy' ? 'Available to buy' : `Available to ${req.mode}`)
    }
    if (req.country && property.country === req.country) {
      score += 25
      reasons.push(`Located in ${property.country}`)
    }
    if (req.city && property.city.toLowerCase() === req.city.toLowerCase()) {
      score += 10
      reasons.push(`In ${property.city}`)
    }
    if (req.budgetUsd) {
      const usd = toUsd(property.price, property.currency)
      if (usd <= req.budgetUsd) {
        score += 20
        reasons.push('Within budget')
      } else if (usd <= req.budgetUsd * 1.15) {
        score += 8
        reasons.push('Slightly above budget')
      }
    }
    return { property, score: Math.min(score, 100), reasons }
  })
    .filter((m) => m.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
}
