import { Hero } from '@/components/home/hero'
import { CategoryGrid } from '@/components/home/category-grid'
import { FeaturedListings } from '@/components/home/featured-listings'
import { AudienceSection } from '@/components/home/audience-section'
import { AssistantPromo } from '@/components/home/assistant-promo'
import { ServicesSection } from '@/components/home/services-section'
import { getCountries, getFeaturedProperties } from '@/lib/services/properties'

export default function HomePage() {
  return (
    <>
      <Hero countries={getCountries()} />
      <CategoryGrid />
      <FeaturedListings properties={getFeaturedProperties(6)} />
      <AssistantPromo />
      <AudienceSection />
      <ServicesSection />
    </>
  )
}
