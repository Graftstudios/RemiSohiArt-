import { Header } from '@/components/header'
import { AboutSection } from '@/components/about-section'
import { CommissionsSection } from '@/components/commissions-section'
import { FooterMinimal } from '@/components/footer-minimal'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About | Remi Sohi Art',
  description: 'Learn about Remi Sohi, a contemporary abstract artist creating luxury artworks for discerning collectors.',
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-20">
        <AboutSection />
        <CommissionsSection />
      </div>
      <FooterMinimal />
    </main>
  )
}
