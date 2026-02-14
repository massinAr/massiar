import Link from 'next/link'
import { cn } from '@/lib/utils'

interface CardProps {
  title: string
  description: string
  href: string
  metadata?: string
  className?: string
}

export function Card({ title, description, href, metadata, className }: CardProps) {
  const isExternal = href.startsWith('http')

  const content = (
    <div className={cn(
      '-mx-3 px-3 py-3 rounded-lg transition-colors hover:bg-gray-100 dark:hover:bg-gray-800',
      className
    )}>
      <h3 className="font-medium text-gray-900 dark:text-gray-100">{title}</h3>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{description}</p>
      {metadata && (
        <p className="mt-2 text-xs text-gray-500 dark:text-gray-500">{metadata}</p>
      )}
    </div>
  )

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        {content}
      </a>
    )
  }

  return (
    <Link href={href} className="block">
      {content}
    </Link>
  )
}
