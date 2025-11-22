import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Radix UI Multipurpose Dashboard',
  description: 'A multipurpose dashboard showcasing Radix UI primitives with Next.js 16',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
