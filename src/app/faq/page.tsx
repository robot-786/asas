import { faqs } from '@/data/products'
import { Accordion } from '@/components/ui/Accordion'
import { FadeInUp } from '@/components/ui/Animations'
import { Button } from '@/components/ui/Button'
import { MessageCircle, Mail } from 'lucide-react'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'FAQ | Asas - Frequently Asked Questions',
  description: 'Find answers to common questions about Asas hair care products, shipping, returns, and more.',
}

export default function FAQPage() {
  return (
    <div className="pt-24 pb-16">
      {/* Header */}
      <section className="container-custom mb-12">
        <FadeInUp className="text-center max-w-2xl mx-auto">
          <h1 className="font-serif text-4xl md:text-display font-medium text-forest-900 mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-forest-600 text-lg">
            Got questions? We've got answers. Find everything you need to know about our products and policies below.
          </p>
        </FadeInUp>
      </section>

      {/* FAQ Accordion */}
      <section className="container-narrow mb-16">
        <FadeInUp delay={0.1}>
          <Accordion items={faqs} />
        </FadeInUp>
      </section>

      {/* Contact CTA */}
      <section className="container-narrow">
        <FadeInUp>
          <div className="card p-8 md:p-12 text-center bg-gradient-to-br from-cream-50 to-beige-50">
            <h2 className="font-serif text-heading-lg font-medium text-forest-900 mb-4">
              Still Have Questions?
            </h2>
            <p className="text-forest-600 text-body-lg mb-8 max-w-md mx-auto">
              Can't find what you're looking for? Our team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="mailto:asasnaturals0@gmail.com">
                <Button
                  variant="primary"
                  leftIcon={<Mail className="w-4 h-4" />}
                >
                  Email Us
                </Button>
              </Link>
              <Link href="https://wa.me/3368331337" target="_blank">
                <Button
                  variant="secondary"
                  leftIcon={<MessageCircle className="w-4 h-4" />}
                >
                  WhatsApp
                </Button>
              </Link>
            </div>
          </div>
        </FadeInUp>
      </section>
    </div>
  )
}
