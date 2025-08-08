import type { Metadata } from 'next'
import './globals.css'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Y2K XP VHS Portfolio',
  description: 'Dreamy Y2K/Windows XP/VHS aesthetic portfolio and blog.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="crt min-h-dvh antialiased">
        <div className="min-h-dvh flex flex-col">
          <Nav />
          <main className="flex-1 container mx-auto px-4 py-6 md:py-10">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}