import { Header } from '@/components/header'
import { HeroSlider } from '@/components/hero-slider'
import { GalleryPreview } from '@/components/gallery-preview'
import { FooterMinimal } from '@/components/footer-minimal'
import { initialArtworks } from '@/lib/artwork-store'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSlider />
      <GalleryPreview artworks={initialArtworks} />
      <FooterMinimal />
    </main>
  )
}
