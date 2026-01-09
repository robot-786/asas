'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react'
import { FadeInUp } from '@/components/ui/Animations'

const footerLinks = {
  shop: [
    { href: '/shop', label: 'All Products' },
    { href: '/about', label: 'Our Story' },
    { href: '/faq', label: 'FAQ' },
  ],
  support: [
    { href: '/contact', label: 'Contact Us' },
    { href: '/shipping', label: 'Shipping Info' },
    // { href: '/returns', label: 'Returns & Refunds' }, // Disabled - page not ready yet
  ],
  legal: [
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
  ],
}

const socialLinks = [
  { href: 'https://instagram.com/asas_naturals', icon: Instagram, label: 'Instagram' }
]

export function Footer() {
  return (
    <footer className="bg-forest-900 text-cream-100 pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <FadeInUp className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <span className="font-serif text-3xl font-medium text-cream-50">
                Asas
              </span>
            </Link>
            <p className="text-cream-300 text-body-sm leading-relaxed mb-6">
              Rooted in Nature, Backed by Science. Discover the power of natural
              hair care with our premium fermented onion products.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-forest-800 text-cream-200 hover:bg-forest-700 hover:text-cream-50 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </FadeInUp>

          {/* Shop Links */}
          <FadeInUp delay={0.1}>
            <h3 className="font-serif text-lg font-medium text-cream-50 mb-6">
              Shop
            </h3>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream-300 hover:text-cream-50 transition-colors text-body-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </FadeInUp>

          {/* Support Links */}
          <FadeInUp delay={0.2}>
            <h3 className="font-serif text-lg font-medium text-cream-50 mb-6">
              Support
            </h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream-300 hover:text-cream-50 transition-colors text-body-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </FadeInUp>

          {/* Contact Info */}
          <FadeInUp delay={0.3}>
            <h3 className="font-serif text-lg font-medium text-cream-50 mb-6">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-cream-400 mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:asasnaturals0@gmail.com"
                  className="text-cream-300 hover:text-cream-50 transition-colors text-body-sm"
                >
                  asasnaturals0@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-cream-400 mt-0.5 flex-shrink-0" />
                <a
                  href="tel:+1234567890"
                  className="text-cream-300 hover:text-cream-50 transition-colors text-body-sm"
                >
                  +92 (336) 8331337
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-cream-400 mt-0.5 flex-shrink-0" />
                <span className="text-cream-300 text-body-sm">
                  Islamabad, Pakistan
                </span>
              </li>
            </ul>
          </FadeInUp>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-forest-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-cream-400 text-body-sm">
              © {new Date().getFullYear()} Asas. All rights reserved.
            </p>
            <div className="flex gap-6">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-cream-400 hover:text-cream-50 transition-colors text-body-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
