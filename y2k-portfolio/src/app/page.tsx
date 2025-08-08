import Link from 'next/link'
import { XPWindow } from '@/components/XPWindow'

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="text-center space-y-4">
        <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-glow text-y2kPink">
          Dream Desk OS
        </h1>
        <p className="text-lg text-white/80 max-w-2xl mx-auto">
          3D • Cinematics • Photography • Motion Graphics • Products • Blog • Links
        </p>
      </section>

      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { href: '/3d', title: '3D Work', desc: 'Models • Renders • Reels' },
          { href: '/cinematics', title: 'Cinematics', desc: 'Edits • Scenes • Experiments' },
          { href: '/photography', title: 'Photography', desc: 'Dreamscapes • Film • Digital' },
          { href: '/motion-graphics', title: 'Motion Graphics', desc: 'Title cards • Visualizers' },
          { href: '/products', title: 'Products', desc: 'Packs • Assets • Future drops' },
          { href: '/blog', title: 'Blog', desc: 'WIP logs • Thoughts • Process' },
          { href: '/links', title: 'Links', desc: 'Socials • Contact • Network' }
        ].map((item) => (
          <Link key={item.href} href={item.href}>
            <XPWindow title={item.title} className="h-full">
              <p className="text-sm opacity-80">{item.desc}</p>
            </XPWindow>
          </Link>
        ))}
      </section>
    </div>
  )
}