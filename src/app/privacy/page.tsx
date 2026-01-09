import { FadeInUp } from '@/components/ui/Animations'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | Asas',
  description: 'Learn how Asas collects, uses, and protects your personal information.',
}

export default function PrivacyPage() {
  return (
    <div className="pt-24 pb-16">
      {/* Header */}
      <section className="container-custom mb-12">
        <FadeInUp className="text-center max-w-2xl mx-auto">
          <h1 className="font-serif text-4xl md:text-display font-medium text-forest-900 mb-4">
            Privacy Policy
          </h1>
          <p className="text-forest-600 text-body-sm">
            Last updated: January 2025
          </p>
        </FadeInUp>
      </section>

      {/* Content */}
      <section className="container-narrow">
        <FadeInUp>
          <div className="card p-6 md:p-10">
            <div className="prose prose-forest max-w-none space-y-8">
              <div>
                <h2 className="font-serif text-xl font-medium text-forest-900 mb-4">
                  1. Information We Collect
                </h2>
                <p className="text-forest-600 leading-relaxed mb-4">
                  When you place an order on our website, we collect the following information:
                </p>
                <ul className="list-disc list-inside space-y-2 text-forest-600">
                  <li>Full name</li>
                  <li>Email address</li>
                  <li>Phone number</li>
                  <li>Shipping address</li>
                  <li>Order details</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-xl font-medium text-forest-900 mb-4">
                  2. How We Use Your Information
                </h2>
                <p className="text-forest-600 leading-relaxed mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc list-inside space-y-2 text-forest-600">
                  <li>Process and fulfill your orders</li>
                  <li>Send order confirmations and updates</li>
                  <li>Contact you regarding your order</li>
                  <li>Improve our products and services</li>
                  <li>Send promotional communications (with your consent)</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-xl font-medium text-forest-900 mb-4">
                  3. Information Sharing
                </h2>
                <p className="text-forest-600 leading-relaxed">
                  We do not sell, trade, or rent your personal information to third parties. 
                  We may share your information only with delivery partners to fulfill your order.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-xl font-medium text-forest-900 mb-4">
                  4. Data Security
                </h2>
                <p className="text-forest-600 leading-relaxed">
                  We implement appropriate security measures to protect your personal information. 
                  However, no method of transmission over the Internet is 100% secure.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-xl font-medium text-forest-900 mb-4">
                  5. Cookies
                </h2>
                <p className="text-forest-600 leading-relaxed">
                  We use cookies to enhance your browsing experience and remember your cart items. 
                  You can disable cookies in your browser settings, but this may affect website functionality.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-xl font-medium text-forest-900 mb-4">
                  6. Your Rights
                </h2>
                <p className="text-forest-600 leading-relaxed mb-4">
                  You have the right to:
                </p>
                <ul className="list-disc list-inside space-y-2 text-forest-600">
                  <li>Access your personal data</li>
                  <li>Request correction of your data</li>
                  <li>Request deletion of your data</li>
                  <li>Opt-out of promotional communications</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-xl font-medium text-forest-900 mb-4">
                  7. Contact Us
                </h2>
                <p className="text-forest-600 leading-relaxed">
                  If you have any questions about this Privacy Policy, please contact us at{' '}
                  <a href="mailto:asasnaturals0@gmail.com" className="text-forest-900 underline hover:no-underline">
                    asasnaturals0@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </FadeInUp>
      </section>
    </div>
  )
}
