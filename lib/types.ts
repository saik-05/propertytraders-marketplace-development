export type ListingMode = 'buy' | 'rent' | 'lease'

export type PropertyType =
  | 'villa'
  | 'house'
  | 'apartment'
  | 'flat'
  | 'commercial'
  | 'land'
  | 'plot'

export type UserRole = 'customer' | 'seller' | 'agent' | 'builder' | 'business'

export type CurrencyCode =
  | 'USD'
  | 'AED'
  | 'GBP'
  | 'INR'
  | 'SGD'
  | 'EUR'
  | 'AUD'
  | 'CAD'
  | 'IDR'
  | 'KES'
  | 'BRL'

export interface ListedBy {
  name: string
  role: Exclude<UserRole, 'customer'>
  company?: string
  phone: string
  email: string
  verified: boolean
  responseTime: string
}

export interface Property {
  id: string
  title: string
  mode: ListingMode
  type: PropertyType
  price: number
  currency: CurrencyCode
  pricePeriod?: 'month' | 'year'
  country: string
  city: string
  location: string
  bedrooms?: number
  bathrooms?: number
  areaSqm: number
  images: string[]
  description: string
  features: string[]
  listedBy: ListedBy
  coordinates: { lat: number; lng: number }
  featured?: boolean
  listedAt: string
  yearBuilt?: number
}

export interface PropertyFilters {
  mode?: ListingMode
  type?: PropertyType
  country?: string
  city?: string
  q?: string
  minPriceUsd?: number
  maxPriceUsd?: number
  bedrooms?: number
}

export interface CustomerRequirements {
  propertyType?: PropertyType
  mode?: ListingMode
  country?: string
  city?: string
  budgetUsd?: number
  timeline?: string
  paymentMethod?: 'cash' | 'credit' | 'loan'
  purpose?: string
  previousExperience?: 'bought' | 'sold' | 'both' | 'none'
}

export interface AppUser {
  id: string
  name: string
  email: string
  role: UserRole
}

export interface AppNotification {
  id: string
  title: string
  body: string
  time: string
  read: boolean
  kind: 'match' | 'price' | 'message' | 'system'
  href?: string
}
