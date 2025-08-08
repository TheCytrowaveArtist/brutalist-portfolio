import fs from 'node:fs'
import path from 'node:path'
import Link from 'next/link'
import { XPWindow } from '@/components/XPWindow'

function getPosts() {
  const postsDir = path.join(process.cwd(), 'content', 'posts')
  if (!fs.existsSync(postsDir)) return []
  return fs
    .readdirSync(postsDir)
    .filter((f) => f.endsWith('.mdx'))
    .map((filename) => {
      const slug = filename.replace(/\.mdx$/, '')
      return { slug, title: slug.replace(/-/g, ' ') }
    })
}

export default function BlogIndexPage() {
  const posts = getPosts()
  return (
    <XPWindow title="Blog">
      {posts.length === 0 ? (
        <p className="opacity-70">No posts yet. Add .mdx files under <code>content/posts</code>.</p>
      ) : (
        <ul className="space-y-2">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link className="underline" href={`/blog/${p.slug}`}>{p.title}</Link>
            </li>
          ))}
        </ul>
      )}
    </XPWindow>
  )
}