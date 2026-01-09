'use client'

import { ReactNode } from 'react'

export function CartProvider({ children }: { children: ReactNode }) {
  // The cart state is managed by Zustand, so this provider
  // is mainly for potential context needs and hydration handling
  return <>{children}</>
}
