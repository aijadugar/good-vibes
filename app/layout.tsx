import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Good Vibes Only',
  description: 'Good vibes, strong sessions, and music for the grind.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/dumble.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/dumble.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/dumble.png',
        type: 'image/svg+xml',
      },
    ],
    apple: '/dumble.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
