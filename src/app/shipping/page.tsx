import { Truck, Clock, MapPin, Package, CheckCircle } from 'lucide-react'
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/ui/Animations'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Shipping Information | Asas',
  description: 'Learn about our shipping policies, delivery times, and coverage areas.',
}

const shippingZones = [
  {
    zone: 'Islamabad',
    time: '1-2 business days',
    cost: 'Free',
  },
  {
    zone: 'Other Cities',
    time: '3-5 business days',
    cost: 'Free',
  },
]

export default function ShippingPage() {
  return (
    <div className="pt-24 pb-16">
      {/* Header */}
      <section className="container-custom mb-12">
        <FadeInUp className="text-center max-w-2xl mx-auto">
          <h1 className="font-serif text-4xl md:text-display font-medium text-forest-900 mb-4">
            Shipping Information
          </h1>
          <p className="text-forest-600 text-lg">
            We offer free shipping across Pakistan with cash on delivery.
          </p>
        </FadeInUp>
      </section>

      {/* Content */}
      <section className="container-narrow">
        <div className="space-y-12">
          {/* Shipping Features */}
          <FadeInUp>
            <StaggerContainer className="grid sm:grid-cols-3 gap-6">
              <StaggerItem>
                <div className="card p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 bg-forest-100 rounded-xl flex items-center justify-center">
                    <Truck className="w-6 h-6 text-forest-600" />
                  </div>
                  <h3 className="font-medium text-forest-900 mb-1">Free Shipping</h3>
                  <p className="text-forest-600 text-body-sm">On all orders across Pakistan</p>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="card p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 bg-forest-100 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-forest-600" />
                  </div>
                  <h3 className="font-medium text-forest-900 mb-1">Fast Delivery</h3>
                  <p className="text-forest-600 text-body-sm">1-5 business days</p>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="card p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 bg-forest-100 rounded-xl flex items-center justify-center">
                    <Package className="w-6 h-6 text-forest-600" />
                  </div>
                  <h3 className="font-medium text-forest-900 mb-1">Cash on Delivery</h3>
                  <p className="text-forest-600 text-body-sm">Pay when you receive</p>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </FadeInUp>

          {/* Delivery Times */}
          <FadeInUp delay={0.1}>
            <div className="card p-6 md:p-8">
              <h2 className="font-serif text-xl font-medium text-forest-900 mb-6 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-forest-500" />
                Delivery Times by Location
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-cream-200">
                      <th className="text-left py-3 px-4 font-medium text-forest-900">Location</th>
                      <th className="text-left py-3 px-4 font-medium text-forest-900">Delivery Time</th>
                      <th className="text-left py-3 px-4 font-medium text-forest-900">Shipping Cost</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shippingZones.map((zone) => (
                      <tr key={zone.zone} className="border-b border-cream-100">
                        <td className="py-4 px-4 text-forest-700">{zone.zone}</td>
                        <td className="py-4 px-4 text-forest-700">{zone.time}</td>
                        <td className="py-4 px-4">
                          <span className="badge badge-success">{zone.cost}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </FadeInUp>

          {/* Process */}
          <FadeInUp delay={0.2}>
            <div className="card p-6 md:p-8">
              <h2 className="font-serif text-xl font-medium text-forest-900 mb-6">
                How It Works
              </h2>
              <div className="space-y-4">
                {[
                  'Place your order online',
                  'We\'ll call to confirm your order details',
                  'Your order is prepared and dispatched',
                  'Receive your order and pay with cash',
                ].map((step, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-forest-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="font-medium text-forest-700 text-body-sm">{index + 1}</span>
                    </div>
                    <p className="text-forest-700 pt-1">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeInUp>

          {/* Note */}
          <FadeInUp delay={0.3}>
            <div className="bg-cream-200 rounded-xl p-6">
              <h3 className="font-medium text-forest-900 mb-2">Please Note</h3>
              <ul className="space-y-2 text-forest-600 text-body-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-forest-500 mt-0.5 flex-shrink-0" />
                  Orders placed before 2 PM are processed the same day
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-forest-500 mt-0.5 flex-shrink-0" />
                  Delivery times may vary during holidays and peak seasons
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-forest-500 mt-0.5 flex-shrink-0" />
                  You will receive tracking information via SMS/Email/WhatsApp
                </li>
              </ul>
            </div>
          </FadeInUp>
        </div>
      </section>
    </div>
  )
}
