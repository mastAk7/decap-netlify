import matter from 'gray-matter'

// Eagerly import all markdown files as raw strings at build time
const files = import.meta.glob('/content/posts/*.md', { as: 'raw', eager: true })

function parseMD(raw, filePath) {
  const { data, content } = matter(raw)
  // derive slug either from frontmatter or filename
  const slug =
    (data.slug && String(data.slug)) ||
    filePath.split('/').pop().replace(/\.md$/, '')

  return {
    ...data,
    slug,
    body: content,
  }
}

export function getAllPosts() {
  const posts = Object.entries(files).map(([path, raw]) => parseMD(raw, path))
  posts.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0))
  return posts
}

export function getPostBySlug(slug) {
  const posts = getAllPosts()
  return posts.find(p => p.slug === slug)
}
