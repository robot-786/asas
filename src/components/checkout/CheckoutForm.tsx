'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { 
  ShoppingBag, 
  ChevronLeft, 
  Truck, 
  Shield, 
  Phone,
  MapPin,
  User,
  Mail,
  FileText,
  Check,
  Loader2,
} from 'lucide-react'
import { useCartStore } from '@/store/cart'
import { Button } from '@/components/ui/Button'
import { Input, Textarea } from '@/components/ui/Input'
import { FadeInUp, FadeInLeft, FadeInRight } from '@/components/ui/Animations'
import { formatPrice } from '@/lib/utils'
import { submitOrder } from '@/actions/order'

// Validation Schema
const checkoutSchema = z.object({
  fullName: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters'),
  email: z
    .string()
    .email('Please enter a valid email address'),
  phone: z
    .string()
    .min(10, 'Phone number must be at least 10 digits')
    .regex(/^[\d\s\-\+\(\)]+$/, 'Please enter a valid phone number'),
  address: z
    .string()
    .min(10, 'Please enter your full address')
    .max(200, 'Address is too long'),
  city: z
    .string()
    .min(2, 'City must be at least 2 characters')
    .max(50, 'City name is too long'),
  notes: z
    .string()
    .max(500, 'Notes must be less than 500 characters')
    .optional(),
})

type CheckoutFormData = z.infer<typeof checkoutSchema>

export function CheckoutForm() {
  const router = useRouter()
  const { items, getTotalPrice, getTotalItems, clearCart } = useCartStore()
  const [mounted, setMounted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)
  const [orderId, setOrderId] = useState('')

  const totalPrice = getTotalPrice()
  const totalItems = getTotalItems()
  const shippingCost = 0 // Free shipping
  const finalTotal = totalPrice + shippingCost

  useEffect(() => {
    setMounted(true)
  }, [])

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, touchedFields },
    watch,
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    mode: 'onChange',
  })

  const watchedFields = watch()

  const onSubmit = async (data: CheckoutFormData) => {
    setIsSubmitting(true)
    
    try {
      // Prepare order items directly
      const orderItems = items.map(item => ({
        name: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
      }))
      
      // Submit order to server action
      const result = await submitOrder({
        customer: data,
        items: orderItems,
        totalPrice: finalTotal,
      })

      if (result.success && result.orderId) {
        setOrderId(result.orderId)
        setOrderComplete(true)
        clearCart()
      } else {
        throw new Error(result.error || 'Order submission failed')
      }
    } catch (error) {
      console.error('Order submission failed:', error)
      alert('Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-forest-600" />
      </div>
    )
  }

  // Order Complete State
  if (orderComplete) {
    return (
      <div className="pt-24 pb-16">
        <div className="container-narrow">
          <FadeInUp>
            <div className="card p-8 md:p-12 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', duration: 0.5 }}
                className="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center"
              >
                <Check className="w-10 h-10 text-green-600" />
              </motion.div>
              
              <h1 className="font-serif text-3xl md:text-4xl font-medium text-forest-900 mb-4">
                Order Confirmed!
              </h1>
              
              <p className="text-forest-600 text-lg mb-2">
                Thank you for your order.
              </p>
              
              <p className="text-forest-500 text-body mb-8">
                Order ID: <span className="font-mono font-medium">{orderId}</span>
              </p>

              <div className="bg-cream-100 rounded-xl p-6 mb-8 text-left max-w-md mx-auto">
                <h3 className="font-medium text-forest-900 mb-3">What happens next?</h3>
                <ul className="space-y-2 text-forest-600 text-body-sm">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-forest-500 mt-0.5" />
                    We'll call you shortly to confirm your order
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-forest-500 mt-0.5" />
                    A confirmation email has been sent to you
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-forest-500 mt-0.5" />
                    Your order will be shipped within 2-3 days
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-forest-500 mt-0.5" />
                    Pay with cash when it arrives
                  </li>
                </ul>
              </div>

              <Link href="/">
                <Button variant="primary">
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </FadeInUp>
        </div>
      </div>
    )
  }

  // Empty Cart State
  if (items.length === 0) {
    return (
      <div className="pt-24 pb-16">
        <div className="container-narrow">
          <div className="card p-8 md:p-12 text-center">
            <div className="w-20 h-20 mx-auto mb-6 bg-cream-200 rounded-full flex items-center justify-center">
              <ShoppingBag className="w-10 h-10 text-forest-400" />
            </div>
            <h1 className="font-serif text-2xl font-medium text-forest-900 mb-4">
              Your cart is empty
            </h1>
            <p className="text-forest-600 mb-8">
              Add some products to your cart before checking out.
            </p>
            <Link href="/shop">
              <Button variant="primary">
                Browse Products
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-24 pb-16 bg-cream-100 min-h-screen">
      <div className="container-custom">
        {/* Back Link */}
        <FadeInUp className="mb-8">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-forest-600 hover:text-forest-900 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Continue Shopping</span>
          </Link>
        </FadeInUp>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Form Column */}
          <div className="lg:col-span-3">
            <FadeInLeft>
              <div className="card p-6 md:p-8">
                <h1 className="font-serif text-2xl md:text-3xl font-medium text-forest-900 mb-2">
                  Checkout
                </h1>
                <p className="text-forest-500 mb-8">
                  Cash on Delivery • Free Shipping
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* Contact Information */}
                  <div>
                    <h2 className="font-serif text-lg font-medium text-forest-900 mb-4 flex items-center gap-2">
                      <User className="w-5 h-5 text-forest-500" />
                      Contact Information
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <Input
                        label="Full Name"
                        placeholder="John Doe"
                        error={errors.fullName?.message}
                        success={touchedFields.fullName && !errors.fullName}
                        {...register('fullName')}
                      />
                      <Input
                        label="Phone Number"
                        type="tel"
                        placeholder="+971 50 123 4567"
                        error={errors.phone?.message}
                        success={touchedFields.phone && !errors.phone}
                        leftIcon={<Phone className="w-4 h-4" />}
                        {...register('phone')}
                      />
                    </div>
                    <div className="mt-4">
                      <Input
                        label="Email Address"
                        type="email"
                        placeholder="john@example.com"
                        error={errors.email?.message}
                        success={touchedFields.email && !errors.email}
                        leftIcon={<Mail className="w-4 h-4" />}
                        helperText="We'll send your order confirmation here"
                        {...register('email')}
                      />
                    </div>
                  </div>

                  {/* Shipping Address */}
                  <div>
                    <h2 className="font-serif text-lg font-medium text-forest-900 mb-4 flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-forest-500" />
                      Shipping Address
                    </h2>
                    <div className="space-y-4">
                      <Textarea
                        label="Full Address"
                        placeholder="Building name, Street, Area..."
                        error={errors.address?.message}
                        success={touchedFields.address && !errors.address}
                        {...register('address')}
                      />
                      <Input
                        label="City"
                        placeholder="Dubai"
                        error={errors.city?.message}
                        success={touchedFields.city && !errors.city}
                        {...register('city')}
                      />
                    </div>
                  </div>

                  {/* Order Notes */}
                  <div>
                    <h2 className="font-serif text-lg font-medium text-forest-900 mb-4 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-forest-500" />
                      Order Notes (Optional)
                    </h2>
                    <Textarea
                      placeholder="Any special instructions for delivery..."
                      error={errors.notes?.message}
                      {...register('notes')}
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    isLoading={isSubmitting}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Placing Order...' : `Place Order • ${formatPrice(finalTotal)}`}
                  </Button>
                </form>
              </div>
            </FadeInLeft>
          </div>

          {/* Order Summary Column */}
          <div className="lg:col-span-2">
            <FadeInRight>
              <div className="card p-6 md:p-8 sticky top-24">
                <h2 className="font-serif text-xl font-medium text-forest-900 mb-6">
                  Order Summary
                </h2>

                {/* Items */}
                <ul className="space-y-4 mb-6">
                  {items.map((item) => (
                    <li key={item.product.id} className="flex gap-4">
                      <div className="w-16 h-16 bg-cream-200 rounded-xl overflow-hidden flex-shrink-0">
                        {item.product.images?.[0]?.url ? (
                          <img
                            src={item.product.images[0].url}
                            alt={item.product.images[0].alt || item.product.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <ShoppingBag className="w-6 h-6 text-forest-300" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-forest-900 text-body-sm line-clamp-2">
                          {item.product.name}
                        </h4>
                        <p className="text-forest-500 text-body-sm">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <span className="font-medium text-forest-900">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="divider mb-6" />

                {/* Totals */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-body-sm">
                    <span className="text-forest-600">Subtotal ({totalItems} items)</span>
                    <span className="text-forest-900">{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between text-body-sm">
                    <span className="text-forest-600">Shipping</span>
                    <span className="text-green-600 font-medium">Free</span>
                  </div>
                </div>

                <div className="divider mb-6" />

                <div className="flex justify-between mb-8">
                  <span className="font-serif text-lg font-medium text-forest-900">Total</span>
                  <span className="font-serif text-2xl font-medium text-forest-900">
                    {formatPrice(finalTotal)}
                  </span>
                </div>

                {/* Trust Badges */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-body-sm text-forest-600">
                    <Truck className="w-5 h-5 text-forest-400" />
                    <span>Free shipping on all orders</span>
                  </div>
                  <div className="flex items-center gap-3 text-body-sm text-forest-600">
                    <Shield className="w-5 h-5 text-forest-400" />
                    <span>Cash on Delivery • No prepayment needed</span>
                  </div>
                </div>
              </div>
            </FadeInRight>
          </div>
        </div>
      </div>
    </div>
  )
}
