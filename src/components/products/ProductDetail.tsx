'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ShoppingBag, 
  Star, 
  Check, 
  Plus, 
  Minus, 
  ChevronLeft,
  Leaf,
  Sparkles,
  Droplets,
  ArrowRight,
} from 'lucide-react'
import { Product } from '@/types'
import { formatPrice } from '@/lib/utils'
import { useCartStore } from '@/store/cart'
import { Button, MotionButton } from '@/components/ui/Button'
import { FadeIn, FadeInUp, FadeInLeft, FadeInRight, StaggerContainer, StaggerItem } from '@/components/ui/Animations'

interface ProductDetailProps {
  product: Product
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const { addItem, openCart } = useCartStore()

  const handleAddToCart = () => {
    addItem(product, quantity)
    openCart()
  }

  const incrementQuantity = () => setQuantity(prev => prev + 1)
  const decrementQuantity = () => setQuantity(prev => Math.max(1, prev - 1))

  return (
    <div className="pt-24 pb-16">
      {/* Breadcrumb */}
      <div className="container-custom mb-8">
        <FadeIn>
          <nav className="flex items-center gap-2 text-body-sm text-forest-500">
            <Link href="/" className="hover:text-forest-700 transition-colors">
              Home
            </Link>
            <ChevronLeft className="w-4 h-4 rotate-180" />
            <Link href="/shop" className="hover:text-forest-700 transition-colors">
              Shop
            </Link>
            <ChevronLeft className="w-4 h-4 rotate-180" />
            <span className="text-forest-900">{product.name}</span>
          </nav>
        </FadeIn>
      </div>

      {/* Main Product Section */}
      <section className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Image Gallery */}
          <FadeInLeft>
            <div className="space-y-4">
              {/* Main Image */}
              <motion.div 
                className="relative aspect-square bg-cream-200 rounded-3xl overflow-hidden"
                layoutId={`product-image-${product.id}`}
              >
                {product.images && product.images.length > 0 && product.images[selectedImageIndex]?.url ? (
                  <img
                    src={product.images[selectedImageIndex].url}
                    alt={product.images[selectedImageIndex].alt || product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <ShoppingBag className="w-24 h-24 text-forest-300 mx-auto mb-4" />
                      <span className="font-serif text-xl text-forest-400">No Image</span>
                    </div>
                  </div>
                )}
              </motion.div>

              {/* Thumbnail Grid */}
              {product.images && product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {product.images.map((image, index) => (
                    <motion.button
                      key={image.id}
                      onClick={() => setSelectedImageIndex(index)}
                      className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                        selectedImageIndex === index
                          ? 'border-forest-900'
                          : 'border-transparent hover:border-forest-300'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {image.url ? (
                        <img
                          src={image.url}
                          alt={image.alt || product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-cream-200 flex items-center justify-center">
                          <Droplets className="w-6 h-6 text-forest-300" />
                        </div>
                      )}
                    </motion.button>
                  ))}
                </div>
              )}
            </div>
          </FadeInLeft>

          {/* Product Info */}
          <FadeInRight>
            <div className="lg:py-4">
              {/* Title & Price */}
              <div className="mb-6">
                <h1 className="font-serif text-3xl md:text-4xl font-medium text-forest-900 mb-4">
                  {product.name}
                </h1>
                
                <div className="flex items-center gap-4 mb-4">
                  <span className="font-serif text-3xl font-medium text-forest-900">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <>
                      <span className="text-xl text-forest-400 line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                      <span className="badge bg-forest-900 text-cream-50">
                        Save {Math.round((1 - product.price / product.originalPrice) * 100)}%
                      </span>
                    </>
                  )}
                </div>

                {/* Rating */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.floor(product.rating)
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-forest-200'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-forest-600 text-body">
                    {product.rating} ({product.reviewCount} reviews)
                  </span>
                </div>
              </div>

              {/* Benefits */}
              {product.benefits && product.benefits.length > 0 && (
                <div className="mb-8">
                  <ul className="space-y-3">
                    {product.benefits.map((benefit, index) => (
                      <motion.li
                        key={index}
                        className="flex items-start gap-3"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className="w-5 h-5 rounded-full bg-forest-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-forest-600" />
                        </div>
                        <span className="text-gray-700">{benefit}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Quantity & Add to Cart */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4">
                  <span className="text-body font-medium text-forest-700">Quantity:</span>
                  <div className="flex items-center gap-2 bg-cream-200 rounded-full p-1">
                    <button
                      onClick={decrementQuantity}
                      className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-cream-300 transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center font-medium text-lg">
                      {quantity}
                    </span>
                    <button
                      onClick={incrementQuantity}
                      className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-cream-300 transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <MotionButton
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  leftIcon={<ShoppingBag className="w-5 h-5" />}
                >
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </MotionButton>

                {product.inStock && (
                  <p className="text-center text-body-sm text-forest-500">
                    ✓ In stock • Ships within 2-3 days
                  </p>
                )}
              </div>

              {/* Description */}
              <div className="pt-6 border-t border-cream-300">
                <p className="text-forest-600 leading-relaxed">
                  {product.description}
                </p>
              </div>
            </div>
          </FadeInRight>
        </div>
      </section>

      {/* How to Use Section */}
      <section className="section bg-cream-50 mt-16">
        <div className="container-custom">
          <FadeInUp className="text-center mb-12">
            <h2 className="font-serif text-heading-xl md:text-display font-medium text-forest-900">
              How to Use
            </h2>
          </FadeInUp>

          <StaggerContainer className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {product.howToUse && product.howToUse.map((step) => (
              <StaggerItem key={step.id}>
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 bg-cream-200 rounded-full flex items-center justify-center">
                    <span className="font-serif text-3xl text-forest-600">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-medium text-forest-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-forest-600 text-body-sm">
                    {step.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Ingredients Section */}
      <section className="section">
        <div className="container-custom">
          <FadeInUp className="text-center mb-12">
            <h2 className="font-serif text-heading-xl md:text-display font-medium text-forest-900">
              Our Ingredients
            </h2>
          </FadeInUp>

          <StaggerContainer className="grid md:grid-cols-3 gap-8">
            {product.ingredients && product.ingredients.map((ingredient) => (
              <StaggerItem key={ingredient.id}>
                <div className="card p-6 text-center h-full">
                  <div className="w-24 h-24 mx-auto mb-4 bg-cream-200 rounded-full overflow-hidden flex items-center justify-center">
                    {ingredient.image ? (
                      <img
                        src={ingredient.image}
                        alt={ingredient.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Leaf className="w-10 h-10 text-forest-500" />
                    )}
                  </div>
                  <h3 className="font-serif text-xl font-medium text-forest-900 mb-3">
                    {ingredient.name}
                  </h3>
                  <p className="text-forest-600 text-body-sm">
                    {ingredient.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="section bg-cream-50">
        <div className="container-custom">
          <FadeInUp className="text-center mb-12">
            <h2 className="font-serif text-heading-xl md:text-display font-medium text-forest-900 mb-4">
              Customer Reviews
            </h2>
            <div className="flex items-center justify-center gap-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-6 h-6 ${
                      i < Math.floor(product.rating)
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-forest-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-forest-700 text-lg">
                {product.rating} out of 5 • {product.reviewCount} reviews
              </span>
            </div>
          </FadeInUp>

          <StaggerContainer className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {product.reviews && product.reviews.map((review) => (
              <StaggerItem key={review.id}>
                <div className="card p-6 h-full flex flex-col">
                  {/* Review Image */}
                  {review.image && (
                    <div className="w-full h-32 mb-4 rounded-lg overflow-hidden">
                      <img
                        src={review.image}
                        alt={`Review by ${review.name}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  
                  {/* Stars */}
                  <div className="flex gap-1 mb-3">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-amber-400 fill-amber-400"
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-forest-700 text-body flex-1 mb-4">
                    "{review.comment}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-forest-900">
                      {review.name}
                    </span>
                    {review.date && (
                      <span className="text-forest-500 text-xs">
                        {new Date(review.date).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </div>
  )
}
