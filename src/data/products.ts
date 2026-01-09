import { Product, FAQItem } from '@/types'

export const products: Product[] = [
  {
    id: '1',
    name: 'Fermented Onion Hair Growth Spray',
    slug: 'fermented-onion-hair-growth-spray',
    price: 25,
    originalPrice: 35,
    description: 'Our signature hair growth spray combines the ancient wisdom of fermented onion with modern science. This lightweight, non-sticky formula penetrates deep into your scalp to nourish hair follicles, reduce hair fall, and promote thicker, fuller hair growth. Made with 100% natural ingredients and free from harsh chemicals.',
    shortDescription: 'Lightweight spray that fights hair fall and promotes thicker, fuller hair.',
    images: [
      {
        id: '1',
        url: '/images/product-1.jpg',
        alt: 'Fermented Onion Hair Growth Spray - Main',
        isPrimary: true,
      },
      {
        id: '2',
        url: '/images/product-1.jpg',
        alt: 'Fermented Onion Hair Growth Spray - Usage',
      },
      {
        id: '3',
        url: '/images/product-1.jpg',
        alt: 'Fermented Onion Hair Growth Spray - Ingredients',
      },
      {
        id: '4',
        url: '/images/product-1.jpg',
        alt: 'Fermented Onion Hair Growth Spray - Lifestyle',
      },
    ],
    ingredients: [
      {
        id: '1',
        name: 'Fermented Onion',
        description: 'Fermented onion boosts hair follicle strength, increases blood circulation, and promotes natural hair regrowth.',
        icon: 'onion',
      },
      {
        id: '2',
        name: 'Rosemary',
        description: 'Stimulates blood circulation to the scalp, promoting stronger and shinier hair while preventing premature graying.',
        icon: 'leaf',
      },
      {
        id: '3',
        name: 'Black Cumin',
        description: 'Black cumin seeds contain amino acids, proteins and fatty acids that strengthen hair roots and add natural shine.',
        icon: 'seeds',
      },
    ],
    howToUse: [
      {
        id: '1',
        step: 1,
        title: 'Spray',
        description: 'Apply 5-6 sprays directly onto your scalp, focusing on areas with thinning hair.',
        icon: 'spray',
      },
      {
        id: '2',
        step: 2,
        title: 'Massage',
        description: 'Gently massage into your scalp using circular motions for 2-3 minutes.',
        icon: 'hand',
      },
      {
        id: '3',
        step: 3,
        title: 'Leave',
        description: 'Leave in overnight or for at least 2 hours before washing. Use daily for best results.',
        icon: 'moon',
      },
    ],
    benefits: [
      'Boosts hair growth & thickness',
      'Fermented Onion + Rosemary (No bad smell!)',
      'Non-sticky, daily leave-in formula',
      '100% Natural Ingredients',
      'Suitable for all hair types',
    ],
    reviews: [
      {
        id: '1',
        author: 'Sarah K.',
        rating: 5,
        title: 'Amazing Results!',
        content: 'Our customers are loving the hair growth spray. Powerful formula, pleasure to use!',
        date: '2024-12-15',
        verified: true,
      },
      {
        id: '2',
        author: 'Amina R.',
        rating: 5,
        title: 'No bad smell at all',
        content: 'I was worried about the onion smell but it actually smells like rosemary! My hair feels so much stronger.',
        date: '2024-12-10',
        verified: true,
      },
      {
        id: '3',
        author: 'Fatima H.',
        rating: 5,
        title: 'Visible difference in 3 weeks',
        content: 'Started seeing baby hairs growing within 3 weeks of daily use. Highly recommend!',
        date: '2024-12-01',
        verified: true,
      },
    ],
    inStock: true,
    stockQuantity: 50,
    category: 'Hair Care',
    tags: ['hair growth', 'natural', 'onion', 'spray'],
    rating: 4.9,
    reviewCount: 523,
  },
]

export const faqs: FAQItem[] = [
  {
    id: '1',
    question: 'Does it smell like onion?',
    answer: 'No, it smells like Rosemary! Our fermentation process eliminates the typical onion odor while retaining all the beneficial properties. The pleasant rosemary scent makes it perfect for daily use.',
  },
  {
    id: '2',
    question: 'Is it sticky?',
    answer: 'No, it\'s a light mist. Our spray formula is designed to be lightweight and non-greasy, so you can use it daily without worrying about residue or stickiness.',
  },
  {
    id: '3',
    question: 'When will I see results?',
    answer: 'Results vary, but many customers see visible changes in hair thickness and reduced hair fall within 3-4 weeks of daily use. For best results, we recommend consistent use for at least 2-3 months.',
  },
  {
    id: '4',
    question: 'How often should I use it?',
    answer: 'Daily for best results. Apply before bed and leave overnight, or apply in the morning and leave for at least 2 hours before washing. Consistency is key to seeing results.',
  },
  {
    id: '5',
    question: 'Is it suitable for all hair types?',
    answer: 'Yes! Our formula is designed to work with all hair types - straight, wavy, curly, or coily. It\'s also suitable for color-treated hair.',
  },
  {
    id: '6',
    question: 'Are there any side effects?',
    answer: 'Our product is made with 100% natural ingredients and is generally safe for all users. However, we recommend doing a patch test before first use if you have sensitive skin or known allergies.',
  },
]

export const heroContent = {
  title: "Nature's Secret to Thicker, Fuller Hair.",
  subtitle: 'Tired of hair fall and sticky oils? Meet the lightweight spray that fights back.',
  ctaText: 'Shop Now',
  ctaLink: '/products/fermented-onion-hair-growth-spray',
  marqueeText: 'Loved by 500+ Customers • As seen at Expo 2025 • ',
}

export const aboutContent = {
  mission: 'Rooted in Nature, Backed by Science.',
  description: 'We created Asas to bring you the power of onion without the mess. Effective, natural, and pleasant to use.',
  values: [
    {
      title: '100% Natural',
      description: 'All our ingredients are sourced from nature',
    },
    {
      title: 'Science-Backed',
      description: 'Formulated based on proven research',
    },
    {
      title: 'Cruelty-Free',
      description: 'Never tested on animals',
    },
  ],
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug)
}

export function getAllProducts(): Product[] {
  return products
}

export function getFeaturedProducts(): Product[] {
  return products.slice(0, 4)
}
