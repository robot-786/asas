import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: process.env.NODE_ENV === 'production',
  token: process.env.SANITY_API_TOKEN,
})

// Image URL builder
const builder = imageUrlBuilder(sanityClient)

export function urlFor(source: any) {
  return builder.image(source)
}

// GROQ Queries
export const PRODUCTS_QUERY = `*[_type == "product" && !(_id in path("drafts.**"))] | order(orderRank) {
  _id,
  name,
  "slug": slug.current,
  price,
  originalPrice,
  description,
  shortDescription,
  inStock,
  stockQuantity,
  "images": images[]{
    _key,
    "url": asset->url,
    alt,
    "isPrimary": _key == ^.images[0]._key
  },
  ingredients[]{
    _key,
    name,
    description,
    "image": image.asset->url,
    icon
  },
  howToUse[]{
    _key,
    step,
    title,
    description
  },
  benefits,
  "category": "Hair Care",
  "tags": [],
  "rating": 4.8,
  "reviewCount": 156,
  "faqs": [],
  reviews[]{
    _key,
    name,
    rating,
    comment,
    date,
    "image": image.asset->url
  }
}`

export const PRODUCT_BY_SLUG_QUERY = `*[_type == "product" && slug.current == $slug][0] {
  _id,
  "id": _id,
  name,
  "slug": slug.current,
  price,
  originalPrice,
  description,
  shortDescription,
  inStock,
  stockQuantity,
  "images": images[]{
    "id": _key,
    "url": asset->url,
    alt,
    "isPrimary": _key == ^.images[0]._key
  },
  ingredients[]{
    "id": _key,
    name,
    description,
    "image": image.asset->url,
    icon
  },
  howToUse[]{
    "id": _key,
    step,
    title,
    description
  },
  benefits,
  "category": "Hair Care",
  "tags": [],
  "rating": 4.8,
  "reviewCount": 156,
  "faqs": [],
  reviews[]{
    "id": _key,
    name,
    rating,
    comment,
    date,
    "image": image.asset->url
  }
}`

export const SETTINGS_QUERY = `*[_type == "settings"][0] {
  _id,
  siteName,
  siteDescription,
  deliveryCharges {
    standard,
    express,
    freeDeliveryThreshold
  },
  contactInfo {
    email,
    phone,
    address
  },
  socialLinks {
    instagram,
    facebook,
    twitter
  },
  policies {
    shippingPolicy,
    returnPolicy,
    privacyPolicy,
    termsOfService
  }
}`
