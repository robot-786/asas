import { FadeInUp } from '@/components/ui/Animations'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service | Asas',
  description: 'Read our terms and conditions for using the Asas website and purchasing our products.',
}

export default function TermsPage() {
  return (
    <div className="pt-24 pb-16">
      {/* Header */}
      <section className="container-custom mb-12">
        <FadeInUp className="text-center max-w-2xl mx-auto">
          <h1 className="font-serif text-4xl md:text-display font-medium text-forest-900 mb-4">
            Terms of Service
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
                  1. Acceptance of Terms
                </h2>
                <p className="text-forest-600 leading-relaxed">
                  By accessing and using this website, you accept and agree to be bound by the 
                  terms and provisions of this agreement. If you do not agree to abide by these 
                  terms, please do not use this website.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-xl font-medium text-forest-900 mb-4">
                  2. Products and Pricing
                </h2>
                <p className="text-forest-600 leading-relaxed mb-4">
                  All product descriptions and prices are subject to change without notice. 
                  We reserve the right to modify or discontinue any product at any time.
                </p>
                <p className="text-forest-600 leading-relaxed">
                  Prices displayed on the website are in PKR (Pakistani Rupee) unless otherwise stated.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-xl font-medium text-forest-900 mb-4">
                  3. Orders and Payment
                </h2>
                <p className="text-forest-600 leading-relaxed mb-4">
                  All orders are subject to acceptance and availability. We reserve the right 
                  to refuse or cancel any order for any reason.
                </p>
                <p className="text-forest-600 leading-relaxed">
                  We offer Cash on Delivery (COD) as our primary payment method. Payment is 
                  due upon receipt of your order.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-xl font-medium text-forest-900 mb-4">
                  4. Shipping and Delivery
                </h2>
                <p className="text-forest-600 leading-relaxed">
                  Delivery times are estimates and not guaranteed. We are not responsible for 
                  delays caused by shipping carriers, customs, or other factors beyond our control.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-xl font-medium text-forest-900 mb-4">
                  5. Returns and Refunds
                </h2>
                <p className="text-forest-600 leading-relaxed">
                  Please refer to our Returns & Refunds page for detailed information about 
                  our return policy.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-xl font-medium text-forest-900 mb-4">
                  6. Intellectual Property
                </h2>
                <p className="text-forest-600 leading-relaxed">
                  All content on this website, including text, images, logos, and graphics, 
                  is the property of Asas and is protected by copyright laws. You may not 
                  reproduce, distribute, or use any content without our written permission.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-xl font-medium text-forest-900 mb-4">
                  7. Product Usage Disclaimer
                </h2>
                <p className="text-forest-600 leading-relaxed">
                  Our products are for external use only. Results may vary. We recommend 
                  performing a patch test before first use. If irritation occurs, discontinue 
                  use immediately. This product is not intended to diagnose, treat, cure, or 
                  prevent any disease.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-xl font-medium text-forest-900 mb-4">
                  8. Limitation of Liability
                </h2>
                <p className="text-forest-600 leading-relaxed">
                  Asas shall not be liable for any indirect, incidental, special, or 
                  consequential damages arising from your use of our products or website.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-xl font-medium text-forest-900 mb-4">
                  9. Governing Law
                </h2>
                <p className="text-forest-600 leading-relaxed">
                  These terms shall be governed by and construed in accordance with the 
                  laws of Pakistan.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-xl font-medium text-forest-900 mb-4">
                  10. Contact Information
                </h2>
                <p className="text-forest-600 leading-relaxed">
                  For any questions regarding these Terms of Service, please contact us at{' '}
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
