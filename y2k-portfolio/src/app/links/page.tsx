import { XPWindow } from '@/components/XPWindow'

const links = [
  { label: 'Instagram', href: 'https://instagram.com/yourhandle' },
  { label: 'YouTube', href: 'https://youtube.com/@yourhandle' },
  { label: 'Vimeo', href: 'https://vimeo.com/yourhandle' },
  { label: 'Behance', href: 'https://behance.net/yourhandle' },
  { label: 'ArtStation', href: 'https://artstation.com/yourhandle' },
  { label: 'Twitter/X', href: 'https://x.com/yourhandle' },
  { label: 'Email', href: 'mailto:you@example.com' }
]

export default function LinksPage() {
  return (
    <XPWindow title="Links">
      <ul className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="block rounded border border-white/10 bg-white/5 px-3 py-2 hover:bg-white/10 transition"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </XPWindow>
  )
}