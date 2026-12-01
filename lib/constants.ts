import type { ListingMode, PropertyType, UserRole } from './types'

export const PROPERTY_TYPES: { value: PropertyType; label: string; description: string }[] = [
  { value: 'villa', label: 'Villa', description: 'Private luxury residences' },
  { value: 'house', label: 'House', description: 'Detached & family homes' },
  { value: 'apartment', label: 'Apartment', description: 'Serviced & city living' },
  { value: 'flat', label: 'Flat', description: 'Compact urban units' },
  { value: 'commercial', label: 'Commercial', description: 'Offices, retail & industrial' },
  { value: 'land', label: 'Land', description: 'Agricultural & estates' },
  { value: 'plot', label: 'Plot', description: 'Ready-to-build lots' },
]

export const LISTING_MODES: { value: ListingMode; label: string }[] = [
  { value: 'buy', label: 'Buy' },
  { value: 'rent', label: 'Rent' },
  { value: 'lease', label: 'Lease' },
]

export const USER_ROLES: { value: UserRole; label: string; description: string }[] = [
  { value: 'customer', label: 'Customer', description: 'Buy, rent or lease a property' },
  { value: 'seller', label: 'Seller', description: 'List and sell your property' },
  { value: 'agent', label: 'Agent', description: 'Manage listings and clients' },
  { value: 'builder', label: 'Builder', description: 'Showcase new developments' },
  { value: 'business', label: 'Business Owner', description: 'Manage a property portfolio' },
]

export const ROLE_HOME: Record<UserRole, string> = {
  customer: '/onboarding',
  seller: '/dashboard/seller',
  agent: '/dashboard/agent',
  builder: '/dashboard/builder',
  business: '/dashboard/management',
}

export function propertyTypeLabel(type: PropertyType) {
  return PROPERTY_TYPES.find((t) => t.value === type)?.label ?? type
}

export function modeLabel(mode: ListingMode) {
  return mode === 'buy' ? 'For Sale' : mode === 'rent' ? 'For Rent' : 'For Lease'
}
