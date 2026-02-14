import Link from 'next/link'
import { Container } from '@/components/layout/Container'

export default function NotFound() {
  return (
    <Container className="py-24">
      <div className="text-center">
        <h1 className="text-4xl font-medium text-gray-900 dark:text-gray-100">
          404
        </h1>
        <p className="mt-4 text-gray-600 dark:text-gray-400">
          Page not found
        </p>
        <Link
          href="/"
          className="mt-6 inline-block text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors underline underline-offset-4"
        >
          Go back home
        </Link>
      </div>
    </Container>
  )
}
