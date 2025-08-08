import fs from 'node:fs'
import path from 'node:path'
import { notFound } from 'next/navigation'
import { XPWindow } from '@/components/XPWindow'

export async function generateStaticParams() {
  const dir = path.join(process.cwd(), 'content', 'posts')
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.mdx'))
    .map((filename) => ({ slug: filename.replace(/\.mdx$/, '') }))
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const filePath = path.join(process.cwd(), 'content', 'posts', `${params.slug}.mdx`)
  if (!fs.existsSync(filePath)) return notFound()
  const Post = (await import(`../../../../content/posts/${params.slug}.mdx`)).default
  return (
    <XPWindow title={params.slug.replace(/-/g, ' ')}>
      <article className="prose prose-invert max-w-none">
        <Post />
      </article>
    </XPWindow>
  )
}