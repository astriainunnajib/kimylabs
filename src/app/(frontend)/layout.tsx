import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './styles.css'

const siteTitle = process.env.FIGMA_SITE_NAME || 'Next.js App'
const siteDescription =
  process.env.FIGMA_SITE_DESCRIPTION ||
  'A Next.js application ready for development.'

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-50 text-neutral-900 antialiased">
        {children}
      </body>
    </html>
  )
}
