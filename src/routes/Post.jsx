import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { getPostBySlug } from '../lib/posts.js'

// Tiny Markdown renderer: convert newlines and **bold** (keep it minimal for demo)
function renderMarkdown(md) {
  let html = md
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n\n/g, '</p><p>')
  return { __html: `<p>${html}</p>` }
}

export default function Post() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)

  if (!post) {
    return (
      <main style={{ maxWidth: 760, margin: '40px auto', padding: '0 16px', fontFamily: 'system-ui, sans-serif' }}>
        <p>Post not found.</p>
        <p><Link to="/">← Back</Link></p>
      </main>
    )
  }

  return (
    <main style={{ maxWidth: 760, margin: '40px auto', padding: '0 16px', fontFamily: 'system-ui, sans-serif' }}>
      <p><Link to="/">← Back</Link></p>
      <h1 style={{ marginBottom: 8 }}>{post.title}</h1>
      <small style={{ color: '#666' }}>{post.date ? new Date(post.date).toDateString() : ''}</small>
      {post.images && post.images.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 12, marginTop: 16 }}>
          {post.images.map((src, i) => <img key={i} src={src} alt="" style={{ width: '100%', borderRadius: 8 }} />)}
        </div>
      )}
      {post.body && <div style={{ marginTop: 16 }} dangerouslySetInnerHTML={renderMarkdown(post.body)} />}
      {post.links && post.links.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <h3>Links</h3>
          <ul>
            {post.links.map((l, i) => <li key={i}><a href={l.url} target="_blank" rel="noreferrer">{l.label || l.url}</a></li>)}
          </ul>
        </div>
      )}
    </main>
  )
}
