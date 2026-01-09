import { CheckoutForm } from '@/components/checkout/CheckoutForm'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Checkout | Asas',
  description: 'Complete your order with cash on delivery.',
}

export default function CheckoutPage() {
  return <CheckoutForm />
}
