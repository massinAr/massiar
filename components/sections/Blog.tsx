import { Card } from '../ui/Card'
import type { BlogPost } from '@/lib/types'

const posts: BlogPost[] = [
  {
    slug: 'first-post',
    title: 'Getting Started with Next.js',
    description: 'An introduction to building modern web applications with Next.js and React.',
    date: '2024-01-15',
    readingTime: '5 min read',
    tags: ['Next.js', 'React', 'Web Development'],
  },
  {
    slug: 'second-post',
    title: 'The Power of TypeScript',
    description: 'Why TypeScript is essential for building scalable JavaScript applications.',
    date: '2024-02-20',
    readingTime: '7 min read',
    tags: ['TypeScript', 'JavaScript', 'Programming'],
  },
  {
    slug: 'third-post',
    title: 'Mastering Tailwind CSS',
    description: 'Tips and tricks for building beautiful UIs with utility-first CSS.',
    date: '2024-03-10',
    readingTime: '6 min read',
    tags: ['CSS', 'Tailwind', 'Design'],
  },
]

export function Blog() {
  return (
    <section id="blog" className="scroll-mt-16">
      <h2 className="text-xl font-medium text-gray-900 dark:text-gray-100 mb-6">
        Writing
      </h2>
      <div className="space-y-1">
        {posts.map((post) => (
          <Card
            key={post.slug}
            title={post.title}
            description={post.description}
            href={`#`}
            metadata={`${new Date(post.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })} · ${post.readingTime}`}
          />
        ))}
      </div>
    </section>
  )
}
