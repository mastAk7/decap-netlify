import React from 'react'
import { Link } from 'react-router-dom'
import { getAllPosts } from '../lib/posts.js'

export default function App() {
  const posts = getAllPosts()
  return (
    <main style={{ maxWidth: 760, margin: '40px auto', padding: '0 16px', fontFamily: 'system-ui, sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ margin: 0 }}>My Blog</h1>
        <a href="/admin/" style={{ fontSize: 14, textDecoration: 'none' }}>Open Admin →</a>
      </header>

      {posts.length === 0 && <p>No posts yet. Use <code>/admin</code> to create one.</p>}

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {posts.map(p => (
          <li key={p.slug} style={{ padding: '16px 0', borderBottom: '1px solid #eee' }}>
            <h2 style={{ margin: '0 0 6px' }}>
              <Link to={`/post/${p.slug}`} style={{ textDecoration: 'none' }}>{p.title || p.slug}</Link>
            </h2>
            <small style={{ color: '#666' }}>{p.date ? new Date(p.date).toDateString() : ''}</small>
            {p.description && <p style={{ marginTop: 8 }}>{p.description}</p>}
          </li>
        ))}
      </ul>
    </main>
  )
}
