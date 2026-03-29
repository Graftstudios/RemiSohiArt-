import { Header } from '@/components/header'
import { ContactSection } from '@/components/contact-section'
import { FooterMinimal } from '@/components/footer-minimal'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact | Remi Sohi Art',
  description: 'Get in touch with Remi Sohi for inquiries, commissions, or to purchase original abstract artworks.',
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-20">
        <ContactSection />
      </div>
      <FooterMinimal />
    </main>
  )
}
