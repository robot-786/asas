'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Leaf, Droplets } from 'lucide-react'
import { FadeInUp, FadeInLeft, FadeInRight, StaggerContainer, StaggerItem, Float } from '@/components/ui/Animations'
import { Button, MotionButton } from '@/components/ui/Button'
import { Marquee, TrustedByMarquee } from '@/components/ui/Marquee'
import { FeaturedProductCard } from '@/components/products/ProductCard'
import { products, heroContent } from '@/data/products'

const trustedByItems = [
  { id: '1', text: 'Loved by Many Satisfied Customers' },
  { id: '2', text: 'As seen at IWCCI Expo 2025' },
  { id: '3', text: '100% Natural Ingredients' },
  { id: '4', text: 'Made in Pakistan' },
]

const features = [
  {
    icon: Sparkles,
    title: 'Natural Ingredients',
    description: 'Only the purest ingredients from nature',
  },
  {
    icon: Leaf,
    title: 'Science-Backed',
    description: 'Formulated based on proven research',
  },
  {
    icon: Droplets,
    title: 'No Harsh Chemicals',
    description: 'Safe for daily use, suitable for all',
  },
]

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-cream-100 via-cream-200 to-beige-100">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Float className="absolute top-20 right-[10%]">
          <div className="w-64 h-64 bg-forest-100 rounded-full blur-3xl opacity-40" />
        </Float>
        <Float className="absolute bottom-20 left-[5%]">
          <div className="w-96 h-96 bg-beige-200 rounded-full blur-3xl opacity-50" />
        </Float>
      </div>

      <div className="container-custom relative z-10 py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <FadeInUp>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-forest-100 rounded-full text-forest-700 text-body-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                New Arrival
              </span>
            </FadeInUp>

            <FadeInUp delay={0.1}>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-display-lg font-medium text-forest-900 leading-tight mb-6">
                {heroContent.title}
              </h1>
            </FadeInUp>

            <FadeInUp delay={0.2}>
              <p className="text-lg md:text-xl text-forest-600 leading-relaxed mb-8 max-w-lg">
                {heroContent.subtitle}
              </p>
            </FadeInUp>

            <FadeInUp delay={0.3}>
              <div className="flex flex-wrap gap-4">
                <Link href={heroContent.ctaLink}>
                  <MotionButton
                    variant="primary"
                    size="lg"
                    rightIcon={<ArrowRight className="w-5 h-5" />}
                  >
                    {heroContent.ctaText}
                  </MotionButton>
                </Link>
                <Link href="/about">
                  <Button variant="secondary" size="lg">
                    Learn More
                  </Button>
                </Link>
              </div>
            </FadeInUp>

            {/* Features */}
            <FadeInUp delay={0.4}>
              <div className="grid grid-cols-3 gap-4 mt-12">
                {features.map((feature, index) => (
                  <div key={feature.title} className="text-center">
                    <div className="w-10 h-10 mx-auto mb-2 flex items-center justify-center bg-cream-50 rounded-full">
                      <feature.icon className="w-5 h-5 text-forest-600" />
                    </div>
                    <p className="text-body-sm font-medium text-forest-800">
                      {feature.title}
                    </p>
                  </div>
                ))}
              </div>
            </FadeInUp>
          </div>

          {/* Hero Image */}
          <div className="order-1 lg:order-2">
            <FadeInRight delay={0.2}>
              <motion.div
                className="relative aspect-[4/5] bg-gradient-to-br from-cream-300 to-beige-200 rounded-3xl overflow-hidden shadow-elevated"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
              >
                {/* Product Image */}
                <Image
                  src="/images/product-1.jpg"
                  alt="Fermented Onion Hair Growth Spray"
                  fill
                  className="object-cover"
                  priority
                />

                {/* Decorative badge */}
                <motion.div
                  className="absolute bottom-6 left-6 right-6 bg-cream-50/90 backdrop-blur-sm rounded-2xl p-4 shadow-soft"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-forest-100 rounded-xl flex items-center justify-center">
                      <Leaf className="w-6 h-6 text-forest-600" />
                    </div>
                    <div>
                      <p className="font-serif font-medium text-forest-900">100% Natural</p>
                      <p className="text-body-sm text-forest-500">No harsh chemicals</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </FadeInRight>
          </div>
        </div>
      </div>
    </section>
  )
}

export function TrustedBySection() {
  return (
    <Marquee text="🏆 Best Startup Award 2025 - IIUI • Showcased at IWCCI Expo 2025 • " />
  )
}

export function FeaturedProductSection() {
  const featuredProduct = products[0]

  return (
    <section className="section bg-cream-50">
      <div className="container-custom">
        <FadeInUp className="text-center mb-12">
          <span className="text-caption uppercase tracking-wider text-forest-500 mb-2 block">
            Our Bestseller
          </span>
          <h2 className="font-serif text-heading-xl md:text-display font-medium text-forest-900">
            Featured Product
          </h2>
        </FadeInUp>

        <div className="max-w-4xl mx-auto">
          <FeaturedProductCard product={featuredProduct} />
        </div>
      </div>
    </section>
  )
}

export function WhyChooseUsSection() {
  const reasons = [
    {
      number: '01',
      title: 'Fermented for Power',
      description: 'Our unique fermentation process unlocks the full potential of onion extract, making it more effective than raw alternatives.',
    },
    {
      number: '02',
      title: 'No Onion Smell',
      description: 'Advanced processing eliminates the typical onion odor. Enjoy a pleasant rosemary scent instead.',
    },
    {
      number: '03',
      title: 'Lightweight Formula',
      description: 'Non-sticky, non-greasy mist that absorbs quickly. Perfect for daily use without residue.',
    },
    {
      number: '04',
      title: 'Visible Results',
      description: 'Most customers see noticeable improvements in hair thickness and reduced hair fall within 3-4 weeks.',
    },
  ]

  return (
    <section className="section bg-forest-900 text-cream-50">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <FadeInLeft>
              <span className="text-caption uppercase tracking-wider text-forest-300 mb-4 block">
                Why Choose Asas
              </span>
              <h2 className="font-serif text-heading-xl md:text-display font-medium text-cream-50 mb-6">
                The Science of Natural Hair Care
              </h2>
              <p className="text-cream-300 text-body-lg mb-8">
                We combine traditional wisdom with modern science to create products that actually work.
              </p>
            </FadeInLeft>

            <StaggerContainer className="space-y-6">
              {reasons.map((reason) => (
                <StaggerItem key={reason.number}>
                  <div className="flex gap-4">
                    <span className="font-serif text-2xl text-forest-400 flex-shrink-0">
                      {reason.number}
                    </span>
                    <div>
                      <h3 className="font-serif text-lg font-medium text-cream-50 mb-1">
                        {reason.title}
                      </h3>
                      <p className="text-cream-400 text-body-sm">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Image */}
          <FadeInRight>
            <div className="relative aspect-square bg-forest-800 rounded-3xl overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <Leaf className="w-24 h-24 text-forest-600 mx-auto mb-4" />
                  <span className="font-serif text-xl text-forest-500">Product Showcase</span>
                </div>
              </div>
            </div>
          </FadeInRight>
        </div>
      </div>
    </section>
  )
}

export function TestimonialsSection() {
  const testimonials = [
    {
      id: '1',
      content: 'Im using your hair spray and its REALLY working! Gives my hair a super natural shine. I\'ve been using it for a while now, and I\'m loving how it makes my hair look sleek and healthy. The best part is, it doesn\'t make my hair feel sticky or heavy. Highly recommend it to anyone looking for a natural look!',
      rating: 5,
    },
    {
      id: '2',
      content: 'Your product is amazing. My husband and I both used it, and it works magically. Hr wash k baad bht acha asar nazar ata hai. Meri bottle end hony ko hai, I will order again soon. thanks.',
      rating: 5,
    },
    {
      id: '3',
      content: 'Love how lightweight it is. I use it every night and wake up with soft, healthy hair.',
      rating: 5,
    },
  ]

  return (
    <section className="section bg-cream-100">
      <div className="container-custom">
        <FadeInUp className="text-center mb-12">
          <span className="text-caption uppercase tracking-wider text-forest-500 mb-2 block">
            Customer Love
          </span>
          <h2 className="font-serif text-heading-xl md:text-display font-medium text-forest-900">
            What People Say
          </h2>
        </FadeInUp>

        <StaggerContainer className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <StaggerItem key={testimonial.id}>
              <div className="card p-6 h-full flex flex-col">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-amber-400 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Content */}
                <p className="text-forest-700 text-body flex-1 mb-4">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                {/* <p className="font-medium text-forest-900 text-body-sm">
                 
                </p> */}
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}

export function CTASection() {
  return (
    <section className="section bg-gradient-to-br from-beige-100 via-cream-100 to-cream-200">
      <div className="container-narrow text-center">
        <FadeInUp>
          <h2 className="font-serif text-heading-xl md:text-display font-medium text-forest-900 mb-6">
            Ready for Healthier Hair?
          </h2>
          <p className="text-forest-600 text-body-lg mb-8 max-w-2xl mx-auto">
            Join thousands of happy customers who have transformed their hair naturally. Try our hair growth spray today.
          </p>
          <Link href="/shop">
            <MotionButton
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="w-5 h-5" />}
            >
              Shop Now
            </MotionButton>
          </Link>
        </FadeInUp>
      </div>
    </section>
  )
}
