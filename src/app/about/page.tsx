import Image from 'next/image'
import { Leaf, Heart, FlaskConical, Sparkles, Users, Award } from 'lucide-react'
import { FadeInUp, FadeInLeft, FadeInRight, StaggerContainer, StaggerItem } from '@/components/ui/Animations'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us | Asas - Our Story & Mission',
  description: 'Learn about Asas\'s mission to bring you natural, effective hair care products. Rooted in nature, backed by science.',
}

const values = [
  {
    icon: Leaf,
    title: '100% Natural',
    description: 'We source only the finest natural ingredients, ensuring every product is free from harsh chemicals.',
  },
  {
    icon: FlaskConical,
    title: 'Science-Backed',
    description: 'Our formulas are developed based on extensive research and proven traditional wisdom.',
  },
  {
    icon: Heart,
    title: 'Cruelty-Free',
    description: 'We never test on animals. Our products are ethical and environmentally conscious.',
  },
  {
    icon: Award,
    title: 'Quality First',
    description: 'Every batch is tested for purity and potency to ensure you get the best results.',
  },
]

const ingredients = [
  {
    name: 'Fermented Onion',
    description: 'Our signature ingredient, fermented to unlock maximum hair growth potential without the smell.',
    benefits: ['Stimulates follicles', 'Reduces hair fall', 'Promotes thickness'],
  },
  {
    name: 'Rosemary Extract',
    description: 'Known for centuries to promote healthy hair growth and add natural shine.',
    benefits: ['Improves circulation', 'Prevents graying', 'Adds shine'],
  },
  {
    name: 'Black Cumin',
    description: 'Rich in amino acids and proteins that strengthen hair from root to tip.',
    benefits: ['Strengthens roots', 'Reduces breakage', 'Natural nutrients'],
  },
]

const stats = [
  { number: '500+', label: 'Happy Customers' },
  { number: '4.9', label: 'Average Rating' },
  { number: '100%', label: 'Natural Ingredients' },
  { number: '2024', label: 'Founded' },
]

export default function AboutPage() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="section bg-gradient-to-br from-cream-100 via-cream-50 to-beige-100">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <FadeInLeft>
              {/* Pakistani Brand Stamp */}
              <FadeInUp className="mb-6 flex justify-center lg:justify-start">
                <svg 
                  width="120" 
                  height="120" 
                  viewBox="0 0 120 120" 
                  className="transform -rotate-12 hover:rotate-0 transition-transform duration-500 hover:scale-110"
                >
                  {/* Background circle */}
                  <circle
                    cx="60"
                    cy="60"
                    r="55"
                    fill="#1a4d35"
                  />
                  {/* Outer circle border */}
                  <circle
                    cx="60"
                    cy="60"
                    r="55"
                    fill="none"
                    stroke="#f5f1e8"
                    strokeWidth="2.5"
                    strokeDasharray="4 4"
                  />
                  {/* Inner circle */}
                  <circle
                    cx="60"
                    cy="60"
                    r="48"
                    fill="none"
                    stroke="#f5f1e8"
                    strokeWidth="1.5"
                  />
                  {/* Star decoration */}
                  <path
                    d="M60 25 L63 35 L73 35 L65 42 L68 52 L60 45 L52 52 L55 42 L47 35 L57 35 Z"
                    fill="#f5f1e8"
                    opacity="0.5"
                  />
                  {/* Text: PROUD */}
                  <text
                    x="60"
                    y="55"
                    textAnchor="middle"
                    fill="#f5f1e8"
                    fontSize="14"
                    fontWeight="700"
                    fontFamily="serif"
                  >
                    PROUD
                  </text>
                  {/* Text: PAKISTANI */}
                  <text
                    x="60"
                    y="70"
                    textAnchor="middle"
                    fill="#f5f1e8"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="sans-serif"
                    letterSpacing="1"
                  >
                    PAKISTANI
                  </text>
                  {/* Text: BRAND */}
                  <text
                    x="60"
                    y="83"
                    textAnchor="middle"
                    fill="#f5f1e8"
                    fontSize="14"
                    fontWeight="700"
                    fontFamily="serif"
                  >
                    BRAND
                  </text>
                  {/* Decorative dots */}
                  <circle cx="30" cy="60" r="2" fill="#f5f1e8" opacity="0.6" />
                  <circle cx="90" cy="60" r="2" fill="#f5f1e8" opacity="0.6" />
                </svg>
              </FadeInUp>
              
              <span className="text-caption uppercase tracking-wider text-forest-500 mb-4 block">
                Our Story
              </span>
              <h1 className="font-serif text-4xl md:text-display font-medium text-forest-900 mb-6">
                Rooted in Nature, Backed by Science.
              </h1>
              <p className="text-forest-600 text-lg leading-relaxed mb-6">
                We created Asas to bring you the power of onion without the mess. Our journey began with a simple question: why should effective hair care come with unpleasant experiences?
              </p>
              <p className="text-forest-600 text-lg leading-relaxed">
                Through years of research and development, we've perfected a fermentation process that unlocks the full potential of onion extract while eliminating its signature smell. The result? A product that's effective, natural, and pleasant to use.
              </p>
            </FadeInLeft>

            <FadeInRight>
              <div className="relative aspect-square bg-cream-200 rounded-3xl overflow-hidden">
                <Image
                  src="/images/about-hero.jpg"
                  alt="Asas Brand Story"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </FadeInRight>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-forest-900">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <FadeInUp key={stat.label} delay={index * 0.1}>
                <div className="text-center">
                  <span className="font-serif text-4xl md:text-5xl font-medium text-cream-50 block mb-2">
                    {stat.number}
                  </span>
                  <span className="text-cream-300 text-body-sm">
                    {stat.label}
                  </span>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section">
        <div className="container-custom">
          <FadeInUp className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-caption uppercase tracking-wider text-forest-500 mb-4 block">
              Our Mission
            </span>
            <h2 className="font-serif text-heading-xl md:text-display font-medium text-forest-900 mb-6">
              Making Natural Hair Care Accessible
            </h2>
            <p className="text-forest-600 text-lg leading-relaxed">
              We believe everyone deserves access to effective, natural hair care solutions. Our mission is to combine traditional remedies with modern science to create products that truly work, without compromise.
            </p>
          </FadeInUp>

          {/* Values Grid */}
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <StaggerItem key={value.title}>
                <div className="card p-6 text-center h-full">
                  <div className="w-14 h-14 mx-auto mb-4 bg-forest-100 rounded-2xl flex items-center justify-center">
                    <value.icon className="w-7 h-7 text-forest-600" />
                  </div>
                  <h3 className="font-serif text-lg font-medium text-forest-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-forest-600 text-body-sm">
                    {value.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Ingredients Section */}
      <section className="section bg-cream-50">
        <div className="container-custom">
          <FadeInUp className="text-center mb-12">
            <span className="text-caption uppercase tracking-wider text-forest-500 mb-4 block">
              What Goes In
            </span>
            <h2 className="font-serif text-heading-xl md:text-display font-medium text-forest-900">
              Our Key Ingredients
            </h2>
          </FadeInUp>

          <StaggerContainer className="grid md:grid-cols-3 gap-8">
            {ingredients.map((ingredient) => (
              <StaggerItem key={ingredient.name}>
                <div className="card p-8 h-full">
                  <div className="w-20 h-20 mx-auto mb-6 bg-cream-200 rounded-full flex items-center justify-center">
                    <Leaf className="w-10 h-10 text-forest-500" />
                  </div>
                  <h3 className="font-serif text-xl font-medium text-forest-900 mb-3 text-center">
                    {ingredient.name}
                  </h3>
                  <p className="text-forest-600 text-body-sm text-center mb-4">
                    {ingredient.description}
                  </p>
                  <ul className="space-y-2">
                    {ingredient.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-center gap-2 text-body-sm text-forest-700"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-forest-400" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Team/Founder Section
      <section className="section">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <FadeInLeft>
              <div className="relative aspect-[4/5] bg-cream-200 rounded-3xl overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Users className="w-24 h-24 text-forest-300 mx-auto mb-4" />
                    <span className="font-serif text-xl text-forest-400">Founder Image</span>
                  </div>
                </div>
              </div>
            </FadeInLeft>

            <FadeInRight>
              <span className="text-caption uppercase tracking-wider text-forest-500 mb-4 block">
                Meet The Founder
              </span>
              <h2 className="font-serif text-heading-xl md:text-display font-medium text-forest-900 mb-6">
                A Personal Journey
              </h2>
              <p className="text-forest-600 text-lg leading-relaxed mb-6">
                "I started Asas after years of struggling with hair fall myself. I tried countless products, but they were either ineffective or full of chemicals. I knew there had to be a better way."
              </p>
              <p className="text-forest-600 text-lg leading-relaxed mb-6">
                "That's when I discovered the power of fermented onion extract. Traditional remedies had used onion for hair growth for centuries, but the smell made it impractical. Through extensive research, we developed a fermentation process that eliminates the odor while enhancing the benefits."
              </p>
              <p className="text-forest-600 text-lg leading-relaxed">
                "Today, Asas is helping hundreds of people achieve healthier, fuller hair naturally. And this is just the beginning."
              </p>
            </FadeInRight>
          </div>
        </div>
      </section> */}
    </div>
  )
}
