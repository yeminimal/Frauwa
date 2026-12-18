import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import posts from 'virtual:blog-content'

type Post = {
  slug: string
  title: string
  bodyHtml: string
  data: { description?: string; date: string; dateLabel: string; tags?: string[]; image?: string }
}

const publishedPosts = posts as Post[]

export default function BlogSection() {
  return (
    <section id="journal" className="journal-section">
      <div className="journal-heading">
        <div>
          <p className="eyebrow">Notes on considered living</p>
          <h2>Ideas for making <em>home.</em></h2>
        </div>
        <Link className="journal-all-link" to="/blog">View all stories <ArrowUpRight size={16} /></Link>
      </div>
      <div className="journal-grid">
        {publishedPosts.slice(0, 3).map((post) => (
          <Link className="journal-card" to={`/blog/${post.slug}`} key={post.slug}>
            <div className="journal-image-wrap">
              <img src={post.data.image || '/lovable-uploads/HeroImage.jpg'} alt="" className="journal-image" loading="lazy" />
              <span className="journal-card-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
            </div>
            <div className="journal-meta">
              <span>{post.data.tags?.[0] || 'FRAUWA Journal'}</span>
              <time dateTime={post.data.date}>{post.data.dateLabel}</time>
            </div>
            <h3>{post.title}</h3>
            <p>{post.data.description}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
