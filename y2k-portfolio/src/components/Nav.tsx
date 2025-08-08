import Link from 'next/link'

export function Nav() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-black/30">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-block px-2 py-1 rounded-sm bg-xpBlue text-white font-bold shadow">Start</span>
          <span className="font-semibold tracking-wide">Dream Desk</span>
        </Link>
        <nav className="hidden md:flex items-center gap-4 text-sm opacity-90">
          <Link href="/3d">3D</Link>
          <Link href="/cinematics">Cinematics</Link>
          <Link href="/photography">Photography</Link>
          <Link href="/motion-graphics">Motion</Link>
          <Link href="/products">Products</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/links">Links</Link>
        </nav>
      </div>
    </header>
  )
}