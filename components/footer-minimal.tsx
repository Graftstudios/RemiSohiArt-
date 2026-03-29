'use client'

import Link from 'next/link'
import { Instagram, Mail } from 'lucide-react'

export function FooterMinimal() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-12 bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Brand */}
          <Link href="/" className="inline-block mb-6">
            <span className="text-xl sm:text-2xl font-light tracking-[0.2em]">REMI SOHI</span>
          </Link>

          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-4 sm:gap-8 mb-6 text-sm">
            <Link href="/gallery" className="text-background/70 hover:text-gold transition-colors">
              Gallery
            </Link>
            <Link href="/about" className="text-background/70 hover:text-gold transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-background/70 hover:text-gold transition-colors">
              Contact
            </Link>
            <Link href="/admin" className="text-background/70 hover:text-gold transition-colors">
              Artist Portal
            </Link>
          </nav>

          {/* Social */}
          <div className="flex gap-4 mb-8">
            <a 
              href="https://instagram.com/remisohiart"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center border border-background/30 hover:border-gold hover:text-gold transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a 
              href="mailto:hello@remisohiart.com"
              className="w-10 h-10 flex items-center justify-center border border-background/30 hover:border-gold hover:text-gold transition-all duration-300"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs text-background/50">
            &copy; {currentYear} Remi Sohi Art. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
