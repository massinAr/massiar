import { SOCIAL_LINKS } from '@/lib/constants'

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-16">
      <h2 className="text-xl font-medium text-gray-900 dark:text-gray-100 mb-6">
        Get in touch
      </h2>
      <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
        Feel free to reach out if you'd like to collaborate on a project,
        have a question, or just want to say hello.
      </p>
      <div className="flex flex-wrap gap-4">
        <a
          href={SOCIAL_LINKS.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors underline underline-offset-4"
        >
          GitHub
        </a>
        <a
          href={SOCIAL_LINKS.twitter}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors underline underline-offset-4"
        >
          Twitter
        </a>
        <a
          href={SOCIAL_LINKS.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors underline underline-offset-4"
        >
          LinkedIn
        </a>
        <a
          href={`mailto:${SOCIAL_LINKS.email}`}
          className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors underline underline-offset-4"
        >
          Email
        </a>
      </div>
    </section>
  )
}
