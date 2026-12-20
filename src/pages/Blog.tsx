import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Helmet } from 'react-helmet'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import posts from 'virtual:blog-content'

type Post = {
  slug: string
  title: string
  bodyHtml: string
  data: { description?: string; date: string; dateLabel: string; tags?: string[]; image?: string }
}

const publishedPosts = posts as Post[]

export function BlogIndex() {
  return (
    <div className="min-h-screen bg-background">
      <Helmet><title>Journal | FRAUWA</title><meta name="description" content="Thoughtful notes on roofing, materials, and interior design from FRAUWA." /></Helmet>
      <Navbar />
      <main className="blog-page">
        <header className="blog-page-heading">
          <p className="eyebrow">The FRAUWA journal</p>
          <h1>Thoughtful spaces.<br /><em>Lasting ideas.</em></h1>
          <p>Field notes on materials, craft, and the details that make a place feel like yours.</p>
        </header>
        <div className="blog-list">
          {publishedPosts.map((post) => (
            <Link className="blog-list-item" to={`/blog/${post.slug}`} key={post.slug}>
              <img src={post.data.image || '/lovable-uploads/HeroImage.jpg'} alt="" loading="lazy" />
              <div className="blog-list-copy">
                <div className="journal-meta"><span>{post.data.tags?.[0] || 'FRAUWA Journal'}</span><time dateTime={post.data.date}>{post.data.dateLabel}</time></div>
                <h2>{post.title}</h2>
                <p>{post.data.description}</p>
              </div>
              <ArrowUpRight className="blog-list-arrow" size={20} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export function BlogPostPage() {
  const { slug } = useParams()
  const post = publishedPosts.find((entry) => entry.slug === slug)

  if (!post) {
    return (
      <div className="min-h-screen bg-background"><Navbar /><main className="blog-page blog-not-found"><p className="eyebrow">Story not found</p><h1>This page has moved.</h1><Link to="/blog" className="journal-all-link"><ArrowLeft size={16} /> Back to the journal</Link></main><Footer /></div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Helmet><title>{post.title} | FRAUWA Journal</title><meta name="description" content={post.data.description} /></Helmet>
      <Navbar />
      <main className="article-page">
        <Link to="/blog" className="article-back"><ArrowLeft size={16} /> All stories</Link>
        <header className="article-header">
          <div className="journal-meta"><span>{post.data.tags?.[0] || 'FRAUWA Journal'}</span><time dateTime={post.data.date}>{post.data.dateLabel}</time></div>
          <h1>{post.title}</h1>
          <p>{post.data.description}</p>
        </header>
        <img className="article-cover" src={post.data.image || '/lovable-uploads/HeroImage.jpg'} alt={`${post.title} — FRAUWA Journal`} />
        <div className="article-content" dangerouslySetInnerHTML={{ __html: post.bodyHtml }} />
      </main>
      <Footer />
    </div>
  )
}
