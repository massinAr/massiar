import { Container } from '@/components/layout/Container'
import { About } from '@/components/sections/About'
import { Projects } from '@/components/sections/Projects'
import { Blog } from '@/components/sections/Blog'
import { Contact } from '@/components/sections/Contact'

export default function HomePage() {
  return (
    <Container className="py-16 sm:py-24">
      <div className="space-y-16 sm:space-y-32">
        <About />
        <Projects />
        <Blog />
        <Contact />
      </div>
    </Container>
  )
}
