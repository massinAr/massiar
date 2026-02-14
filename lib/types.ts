export interface Project {
  id: string
  title: string
  description: string
  url?: string
  github?: string
  tags: string[]
  image?: string
}

export interface BlogPost {
  slug: string
  title: string
  description: string
  date: string
  readingTime: string
  tags: string[]
}
