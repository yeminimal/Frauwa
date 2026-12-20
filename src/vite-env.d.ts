/// <reference types="vite/client" />

declare module 'virtual:blog-content' {
  type BlogPost = {
    slug: string
    title: string
    bodyHtml: string
    data: {
      description?: string
      date: string
      dateLabel: string
      status: 'draft' | 'published'
      tags?: string[]
      image?: string
    }
  }
  const posts: BlogPost[]
  export default posts
}
