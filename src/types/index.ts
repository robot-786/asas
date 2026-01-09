// Product Types
export interface Product {
  id: string
  name: string
  slug: string
  price: number
  originalPrice?: number
  description: string
  shortDescription: string
  images: ProductImage[]
  ingredients: Ingredient[]
  howToUse: HowToUseStep[]
  benefits: string[]
  reviews: Review[]
  inStock: boolean
  stockQuantity: number
  category: string
  tags: string[]
  rating: number
  reviewCount: number
}

export interface ProductImage {
  id: string
  url: string
  alt: string
  isPrimary?: boolean
}

export interface Ingredient {
  id: string
  name: string
  description: string
  icon?: string
  imageUrl?: string
}

export interface HowToUseStep {
  id: string
  step: number
  title: string
  description: string
  icon?: string
}

export interface Review {
  id: string
  author: string
  rating: number
  title?: string
  content: string
  date: string
  verified: boolean
}

// Cart Types
export interface CartItem {
  product: Product
  quantity: number
}

export interface Cart {
  items: CartItem[]
  totalItems: number
  totalPrice: number
}

// Order Types
export interface OrderFormData {
  fullName: string
  email: string
  phone: string
  address: string
  city: string
  notes?: string
}

export interface Order {
  id: string
  items: CartItem[]
  customer: OrderFormData
  totalPrice: number
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'
  createdAt: string
}

// FAQ Types
export interface FAQItem {
  id: string
  question: string
  answer: string
}

// Site Content Types
export interface HeroContent {
  title: string
  subtitle: string
  ctaText: string
  ctaLink: string
  backgroundImage?: string
}

export interface AboutContent {
  mission: string
  story: string
  values: { title: string; description: string }[]
}
