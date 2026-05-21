import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/toaster'
import SiteHeader from '@/components/site-header'
import SiteFooter from '@/components/site-footer'
import { Providers } from '@/components/providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Boutique E-commerce',
  description: 'Boutique e-commerce moderne avec Next.js et Prisma',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <Providers>
          <SiteHeader />
          <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 relative">
            {children}
          </main>
          <SiteFooter />
          <Toaster />
        </Providers>
      </body>
    </html>
  )
}
