import { Header } from '@/components/header'
import { GallerySection } from '@/components/gallery-section'
import { FooterMinimal } from '@/components/footer-minimal'
import { initialArtworks } from '@/lib/artwork-store'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Gallery | Remi Sohi Art',
  description: 'Browse the complete collection of original abstract artworks by Remi Sohi.',
}

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-20">
        <GallerySection artworks={initialArtworks} />
      </div>
      <FooterMinimal />
    </main>
  )
}
