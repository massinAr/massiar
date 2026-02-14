import { Card } from '../ui/Card'
import type { Project } from '@/lib/types'

const projects: Project[] = [
  {
    id: '1',
    title: 'Project One',
    description: 'A brief description of your first project and what it accomplishes.',
    url: 'https://github.com/yourusername/project-one',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: '2',
    title: 'Project Two',
    description: 'A brief description of your second project and its key features.',
    url: 'https://github.com/yourusername/project-two',
    tags: ['React', 'Node.js', 'PostgreSQL'],
  },
  {
    id: '3',
    title: 'Project Three',
    description: 'A brief description of your third project and what makes it unique.',
    url: 'https://github.com/yourusername/project-three',
    tags: ['Python', 'Django', 'AWS'],
  },
]

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-16">
      <h2 className="text-xl font-medium text-gray-900 dark:text-gray-100 mb-6">
        Projects
      </h2>
      <div className="space-y-1">
        {projects.map((project) => (
          <Card
            key={project.id}
            title={project.title}
            description={project.description}
            href={project.url || '#'}
            metadata={project.tags.join(' · ')}
          />
        ))}
      </div>
    </section>
  )
}
