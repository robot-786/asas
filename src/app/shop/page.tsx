import { sanityClient, PRODUCTS_QUERY } from '@/lib/sanity'
import { ProductCard } from '@/components/products/ProductCard'
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/ui/Animations'
import type { Metadata } from 'next'
import type { Product } from '@/types'

export const metadata: Metadata = {
  title: 'Shop | Asas - Natural Hair Care Products',
  description: 'Discover our collection of natural hair care products. Premium fermented onion hair growth sprays and more.',
}

// Revalidate every 60 seconds
export const revalidate = 60

async function getProducts(): Promise<Product[]> {
  try {
    const products = await sanityClient.fetch(PRODUCTS_QUERY)
    return products || []
  } catch (error) {
    console.error('Error fetching products:', error)
    return []
  }
}

export default async function ShopPage() {
  const products = await getProducts()

  return (
    <div className="pt-24 pb-16">
      {/* Header */}
      <section className="container-custom mb-12">
        <FadeInUp className="text-center">
          <h1 className="font-serif text-4xl md:text-display font-medium text-forest-900 mb-4">
            Our Products
          </h1>
          <p className="text-forest-600 text-lg max-w-2xl mx-auto">
            Discover nature's secret to healthier, fuller hair with our premium collection of natural hair care products.
          </p>
        </FadeInUp>
      </section>

      {/* Products Grid */}
      <section className="container-custom">
        {products.length > 0 ? (
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {products.map((product: Product) => (
              <StaggerItem key={product.id}>
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        ) : (
          <div className="text-center py-16">
            <p className="text-forest-600 text-lg">
              No products available at the moment. Check back soon!
            </p>
          </div>
        )}
      </section>
    </div>
  )
}
