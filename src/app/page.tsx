import {
  HeroSection,
  TrustedBySection,
  FeaturedProductSection,
  WhyChooseUsSection,
  TestimonialsSection,
  CTASection,
} from '@/components/home/HomePageSections'
import { sanityClient, PRODUCTS_QUERY } from '@/lib/sanity'

export const revalidate = 60

async function getProducts() {
  try {
    const products = await sanityClient.fetch(PRODUCTS_QUERY)
    return products || []
  } catch (error) {
    console.error('Error fetching products:', error)
    return []
  }
}

export default async function HomePage() {
  const products = await getProducts()

  return (
    <>
      <HeroSection products={products} />
      <TrustedBySection />
      <FeaturedProductSection products={products} />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <CTASection />
    </>
  )
}
