export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/20">
      <div className="container mx-auto px-4 py-6 text-sm opacity-70 flex items-center justify-between">
        <span>© {new Date().getFullYear()} Dream Desk</span>
        <span className="hidden sm:inline">Y2K • Windows XP • VHS • Dreamy</span>
      </div>
    </footer>
  )
}