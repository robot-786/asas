import { notFound } from 'next/navigation'
import { sanityClient, PRODUCTS_QUERY, PRODUCT_BY_SLUG_QUERY } from '@/lib/sanity'
import { ProductDetail } from '@/components/products/ProductDetail'
import type { Metadata } from 'next'

interface ProductPageProps {
  params: { slug: string }
}

// Revalidate every 60 seconds
export const revalidate = 60

export async function generateStaticParams() {
  try {
    const products = await sanityClient.fetch(PRODUCTS_QUERY)
    console.log('Generated static params for products:', products.length)
    return products.map((product: any) => ({
      slug: product.slug,
    }))
  } catch (error) {
    console.error('Error generating static params:', error)
    return []
  }
}

async function getProduct(slug: string) {
  try {
    console.log('Fetching product with slug:', slug)
    const product = await sanityClient.fetch(PRODUCT_BY_SLUG_QUERY, { slug })
    console.log('Product fetched:', product ? 'Found' : 'Not found')
    if (product) {
      console.log('Product data:', JSON.stringify(product, null, 2))
    }
    return product
  } catch (error) {
    console.error('Error fetching product:', error)
    return null
  }
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await getProduct(params.slug)
  
  if (!product) {
    return {
      title: 'Product Not Found | Asas',
    }
  }

  return {
    title: `${product.name} | Asas`,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      type: 'website',
    },
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProduct(params.slug)

  if (!product) {
    notFound()
  }

  return <ProductDetail product={product} />
}
