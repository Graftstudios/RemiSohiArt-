import React from "react"
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const cormorant = Cormorant_Garamond({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant"
})

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter"
})

export const metadata: Metadata = {
  title: 'Remi Sohi | Art',
  description: 'Discover the exclusive art collection by Remi Sohi. Original luxury artworks ranging from $5,000 to $20,000. Contemporary elegance for discerning collectors.',
  keywords: ['luxury art', 'Remi Sohi', 'contemporary art', 'original artwork', 'art collection'],
  authors: [{ name: 'Remi Sohi' }],
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Remi Sohi Art',
  },
  openGraph: {
    title: 'Remi Sohi | Art',
    description: 'Discover the exclusive art collection by Remi Sohi.',
    type: 'website',
    url: 'https://remisohiart.com',
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${inter.variable} font-sans antialiased bg-background text-foreground`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
