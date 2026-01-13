'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, ShoppingBag, Trash2, ArrowRight } from 'lucide-react'
import { useCartStore } from '@/store/cart'
import { Button, IconButton } from '@/components/ui/Button'
import { formatPrice } from '@/lib/utils'
import { cn } from '@/lib/utils'

export function CartDrawer() {
  const { 
    items, 
    isOpen, 
    closeCart, 
    removeItem, 
    updateQuantity,
    getTotalPrice,
    getTotalItems,
  } = useCartStore()
  
  const [mounted, setMounted] = useState(false)
  const totalPrice = getTotalPrice()
  const totalItems = getTotalItems()

  useEffect(() => {
    setMounted(true)
  }, [])

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  if (!mounted) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-forest-900/30 backdrop-blur-sm z-50"
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-cream-50 shadow-elevated z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-cream-200">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-6 h-6 text-forest-900" />
                <h2 className="font-serif text-xl font-medium text-forest-900">
                  Your Cart
                </h2>
                {totalItems > 0 && (
                  <span className="px-2 py-0.5 bg-forest-100 text-forest-700 text-body-sm font-medium rounded-full">
                    {totalItems}
                  </span>
                )}
              </div>
              <IconButton
                aria-label="Close cart"
                variant="ghost"
                size="sm"
                onClick={closeCart}
              >
                <X className="w-5 h-5" />
              </IconButton>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full px-6 py-12">
                  <div className="w-24 h-24 flex items-center justify-center bg-cream-200 rounded-full mb-6">
                    <ShoppingBag className="w-10 h-10 text-forest-400" />
                  </div>
                  <h3 className="font-serif text-xl font-medium text-forest-900 mb-2">
                    Your cart is empty
                  </h3>
                  <p className="text-forest-600 text-body-sm text-center mb-8">
                    Discover our natural hair care products and add them to your cart.
                  </p>
                  <Button onClick={closeCart} variant="primary">
                    Continue Shopping
                  </Button>
                </div>
              ) : (
                <ul className="divide-y divide-cream-200">
                  {items.map((item, index) => (
                    <motion.li
                      key={item.product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="px-6 py-4"
                    >
                      <div className="flex gap-4">
                        {/* Product Image */}
                        <div className="relative w-20 h-20 bg-cream-200 rounded-xl overflow-hidden flex-shrink-0">
                          {item.product.images?.[0]?.url ? (
                            <img
                              src={item.product.images[0].url}
                              alt={item.product.images[0].alt || item.product.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center text-forest-400">
                              <ShoppingBag className="w-8 h-8" />
                            </div>
                          )}
                        </div>

                        {/* Product Info */}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-serif text-body font-medium text-forest-900 line-clamp-2">
                            {item.product.name}
                          </h4>
                          <p className="text-forest-600 text-body-sm mt-0.5">
                            {formatPrice(item.product.price)}
                          </p>

                          {/* Quantity Controls */}
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center gap-1 bg-cream-200 rounded-full p-1">
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-cream-300 transition-colors"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-8 text-center text-body-sm font-medium">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-cream-300 transition-colors"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <button
                              onClick={() => removeItem(item.product.id)}
                              className="p-2 text-forest-400 hover:text-red-500 transition-colors"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-cream-200 px-6 py-5 bg-cream-100">
                {/* Subtotal */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-forest-600 text-body">Subtotal</span>
                  <span className="font-serif text-xl font-medium text-forest-900">
                    {formatPrice(totalPrice)}
                  </span>
                </div>

                <p className="text-body-sm text-forest-500 mb-4">
                  Shipping calculated at checkout
                </p>

                {/* Actions */}
                <div className="flex flex-col gap-3">
                  <Link href="/checkout" onClick={closeCart}>
                    <Button
                      fullWidth
                      variant="primary"
                      size="lg"
                      rightIcon={<ArrowRight className="w-4 h-4" />}
                    >
                      Checkout
                    </Button>
                  </Link>
                  <Button
                    fullWidth
                    variant="ghost"
                    onClick={closeCart}
                  >
                    Continue Shopping
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
