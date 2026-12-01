import type { CurrencyCode, Property } from './types'

/** Indicative USD conversion rates. Replace with a live FX service later. */
export const USD_RATES: Record<CurrencyCode, number> = {
  USD: 1,
  AED: 0.272,
  GBP: 1.27,
  INR: 0.012,
  SGD: 0.74,
  EUR: 1.08,
  AUD: 0.66,
  CAD: 0.73,
  IDR: 0.000063,
  KES: 0.0077,
  BRL: 0.2,
}

export function toUsd(amount: number, currency: CurrencyCode) {
  return amount * USD_RATES[currency]
}

export function formatPrice(
  amount: number,
  currency: CurrencyCode,
  options: { compact?: boolean } = {},
) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    notation: options.compact ? 'compact' : 'standard',
    maximumFractionDigits: options.compact ? 1 : 0,
  }).format(amount)
}

export function formatPropertyPrice(property: Property, compact = false) {
  const base = formatPrice(property.price, property.currency, { compact })
  if (!property.pricePeriod) return base
  return `${base} / ${property.pricePeriod === 'month' ? 'mo' : 'yr'}`
}

export function formatArea(sqm: number) {
  if (sqm >= 10000) return `${(sqm / 10000).toFixed(1)} ha`
  return `${new Intl.NumberFormat('en-US').format(sqm)} m²`
}
