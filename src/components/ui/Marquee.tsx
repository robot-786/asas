'use client'

import { motion } from 'framer-motion'

interface MarqueeProps {
  text: string
  speed?: 'slow' | 'normal' | 'fast'
}

export function Marquee({ text, speed = 'normal' }: MarqueeProps) {
  const speedClass = {
    slow: 'animate-marquee-slow',
    normal: 'animate-marquee',
    fast: 'animate-marquee',
  }

  const repeatedText = Array(4).fill(text).join(' ')

  return (
    <div className="overflow-hidden bg-forest-900 text-cream-50 py-3">
      <div className="flex whitespace-nowrap">
        <div className={`flex ${speedClass[speed]}`}>
          <span className="text-body-sm font-medium tracking-wide">
            {repeatedText}
          </span>
          <span className="text-body-sm font-medium tracking-wide ml-8">
            {repeatedText}
          </span>
        </div>
      </div>
    </div>
  )
}

// Trusted By Marquee with logos/text
interface TrustedByItem {
  id: string
  text: string
}

interface TrustedByMarqueeProps {
  items: TrustedByItem[]
}

export function TrustedByMarquee({ items }: TrustedByMarqueeProps) {
  return (
    <div className="overflow-hidden py-4 bg-cream-200/50">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: [0, -1000] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: 'loop',
            duration: 20,
            ease: 'linear',
          },
        }}
      >
        {[...items, ...items, ...items].map((item, index) => (
          <div
            key={`${item.id}-${index}`}
            className="flex items-center mx-8"
          >
            <span className="text-forest-600 text-body-sm font-medium">
              {item.text}
            </span>
            <span className="mx-4 text-forest-300">•</span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}
