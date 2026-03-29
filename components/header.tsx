'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

// Social Icons
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="18" cy="6" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3V2z" />
    </svg>
  )
}

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled
          ? 'bg-background/95 backdrop-blur-md'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between h-16 md:h-20">
          {/* Social Icons - Left */}
          <div className="flex items-center">
            <a 
              href="https://www.instagram.com/remisohiart" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-foreground/60 hover:text-foreground transition-colors duration-300"
              aria-label="Instagram"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
          </div>

          {/* Desktop Navigation - Right */}
          <div className="hidden md:flex items-center gap-8">
            <Link 
              href="/gallery"
              className="text-xs tracking-[0.15em] uppercase text-foreground/70 hover:text-foreground transition-colors duration-300"
            >
              Gallery
            </Link>
            
            <Link 
              href="/about"
              className="text-xs tracking-[0.15em] uppercase text-foreground/70 hover:text-foreground transition-colors duration-300"
            >
              About
            </Link>

            <Link 
              href="/contact"
              className="text-xs tracking-[0.15em] uppercase text-foreground/70 hover:text-foreground transition-colors duration-300"
            >
              Contact
            </Link>

            <Link 
              href="/admin"
              className="text-xs tracking-[0.15em] uppercase text-foreground/70 hover:text-foreground transition-colors duration-300"
            >
              Admin
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-foreground/70 hover:text-foreground transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'md:hidden fixed inset-0 top-16 bg-background transition-all duration-500 z-40',
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        )}
      >
        <div className="flex flex-col items-center justify-center h-full gap-10 -mt-16">
          <Link 
            href="/gallery"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-lg tracking-[0.2em] uppercase text-foreground/70 hover:text-foreground transition-colors"
          >
            Gallery
          </Link>
          
          <Link 
            href="/about"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-lg tracking-[0.2em] uppercase text-foreground/70 hover:text-foreground transition-colors"
          >
            About
          </Link>

          <Link 
            href="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-lg tracking-[0.2em] uppercase text-foreground/70 hover:text-foreground transition-colors"
          >
            Contact
          </Link>

          <Link 
            href="/admin"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-lg tracking-[0.2em] uppercase text-foreground/70 hover:text-foreground transition-colors"
          >
            Admin
          </Link>

          {/* Social Icons in Mobile Menu */}
          <div className="flex items-center gap-6 mt-8">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-foreground/50 hover:text-foreground transition-colors"
              aria-label="Instagram"
            >
              <InstagramIcon className="w-6 h-6" />
            </a>
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-foreground/50 hover:text-foreground transition-colors"
              aria-label="Facebook"
            >
              <FacebookIcon className="w-6 h-6" />
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-foreground/50 hover:text-foreground transition-colors"
              aria-label="Twitter"
            >
              <TwitterIcon className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
