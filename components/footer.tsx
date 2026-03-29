import Link from 'next/link'
import { Instagram, Mail } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-16 bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 md:gap-8 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl font-light tracking-[0.2em]">REMI SOHI</span>
            </Link>
            <p className="text-background/60 text-sm leading-relaxed max-w-xs">
              Original artworks for discerning collectors. Each piece tells a story of beauty, emotion, and timeless elegance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-gold mb-6">Quick Links</h4>
            <nav className="flex flex-col gap-3">
              <Link href="/gallery" className="text-sm text-background/70 hover:text-gold transition-colors">
                Gallery
              </Link>
              <Link href="/about" className="text-sm text-background/70 hover:text-gold transition-colors">
                About
              </Link>
              <Link href="/contact" className="text-sm text-background/70 hover:text-gold transition-colors">
                Contact
              </Link>
              <Link href="/admin" className="text-sm text-background/70 hover:text-gold transition-colors">
                Artist Portal
              </Link>
            </nav>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-gold mb-6">Connect</h4>
            <div className="flex gap-4 mb-6">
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
            <p className="text-sm text-background/60">
              Sign up for exclusive previews and updates.
            </p>
            <form className="mt-4 flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-2 bg-transparent border border-background/30 text-sm text-background placeholder:text-background/40 focus:border-gold outline-none transition-colors"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-gold text-foreground text-sm tracking-wider uppercase hover:bg-gold-muted transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-background/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-background/50">
            &copy; {currentYear} Remi Sohi Art. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-background/50">
            <Link href="#" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-gold transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-gold transition-colors">Shipping Info</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
