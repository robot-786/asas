'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ShoppingBag, Star } from 'lucide-react'
import { Product } from '@/types'
import { formatPrice } from '@/lib/utils'
import { useCartStore } from '@/store/cart'
import { Button } from '@/components/ui/Button'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem, openCart } = useCartStore()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product)
    openCart()
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      className="group"
    >
      <Link href={`/products/${product.slug}`} className="block">
        {/* Image Container */}
        <motion.div
          className="relative aspect-product bg-cream-200 rounded-2xl overflow-hidden mb-4"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <Image
            src={product.images?.[0]?.url || '/images/placeholder.jpg'}
            alt={product.images?.[0]?.alt || product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Discount Badge */}
          {product.originalPrice && product.originalPrice > product.price && (
            <div className="absolute top-3 left-3">
              <span className="badge bg-forest-900 text-cream-50">
                Save {Math.round((1 - product.price / product.originalPrice) * 100)}%
              </span>
            </div>
          )}

          {/* Out of Stock Overlay */}
          {!product.inStock && (
            <div className="absolute inset-0 bg-cream-50/80 flex items-center justify-center">
              <span className="badge badge-warning">Out of Stock</span>
            </div>
          )}

          {/* Quick Add Button */}
          {product.inStock && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileHover={{ opacity: 1, y: 0 }}
              className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              <Button
                fullWidth
                variant="primary"
                size="sm"
                onClick={handleAddToCart}
                leftIcon={<ShoppingBag className="w-4 h-4" />}
              >
                Add to Cart
              </Button>
            </motion.div>
          )}
        </motion.div>

        {/* Product Info */}
        <div className="space-y-2">
          {/* Rating */}
          <div className="flex items-center gap-1">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < Math.floor(product.rating)
                      ? 'text-amber-400 fill-amber-400'
                      : 'text-forest-200'
                  }`}
                />
              ))}
            </div>
            <span className="text-caption text-forest-500">
              ({product.reviewCount})
            </span>
          </div>

          {/* Name */}
          <h3 className="font-serif text-lg font-medium text-forest-900 group-hover:text-forest-700 transition-colors line-clamp-2">
            {product.name}
          </h3>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="font-sans text-body font-semibold text-forest-900">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="font-sans text-body-sm text-forest-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.article>
  )
}

// Featured Product Card - Larger variant
interface FeaturedProductCardProps {
  product: Product
}

export function FeaturedProductCard({ product }: FeaturedProductCardProps) {
  const { addItem, openCart } = useCartStore()

  const handleAddToCart = () => {
    addItem(product)
    openCart()
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="card-hover overflow-hidden"
    >
      <div className="grid md:grid-cols-2 gap-6 p-6">
        {/* Image */}
        <Link href={`/products/${product.slug}`}>
          <motion.div
            className="relative aspect-square bg-cream-200 rounded-xl overflow-hidden"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            {product.images?.[0]?.url ? (
              <img
                src={product.images[0].url}
                alt={product.images[0].alt || product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <ShoppingBag className="w-16 h-16 text-forest-300 mx-auto mb-2" />
                  <span className="text-forest-400 text-body">Product Image</span>
                </div>
              </div>
            )}
          </motion.div>
        </Link>

        {/* Content */}
        <div className="flex flex-col justify-center">
          <span className="text-caption uppercase tracking-wider text-forest-500 mb-2">
            Featured Product
          </span>
          
          <Link href={`/products/${product.slug}`}>
            <h3 className="font-serif text-heading-lg font-medium text-forest-900 mb-3 hover:text-forest-700 transition-colors">
              {product.name}
            </h3>
          </Link>

          <p className="text-forest-600 text-body mb-4 line-clamp-3">
            {product.shortDescription}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(product.rating)
                      ? 'text-amber-400 fill-amber-400'
                      : 'text-forest-200'
                  }`}
                />
              ))}
            </div>
            <span className="text-body-sm text-forest-500">
              {product.rating} ({product.reviewCount} reviews)
            </span>
          </div>

          {/* Price & CTA */}
          <div className="flex items-center gap-4">
            <Button
              variant="primary"
              onClick={handleAddToCart}
              disabled={!product.inStock}
            >
              Buy - {formatPrice(product.price)}
            </Button>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-body text-forest-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
}
