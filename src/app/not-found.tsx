import Link from 'next/link'
import { Home, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="font-serif text-8xl md:text-9xl font-medium text-forest-200 mb-4">
          404
        </h1>
        <h2 className="font-serif text-2xl md:text-3xl font-medium text-forest-900 mb-4">
          Page Not Found
        </h2>
        <p className="text-forest-600 text-lg mb-8 max-w-md mx-auto">
          Sorry, we couldn't find the page you're looking for. It might have been moved or doesn't exist.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button variant="primary" leftIcon={<Home className="w-4 h-4" />}>
              Go Home
            </Button>
          </Link>
          <Link href="/shop">
            <Button variant="secondary" leftIcon={<ArrowLeft className="w-4 h-4" />}>
              Browse Shop
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
