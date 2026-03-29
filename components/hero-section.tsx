'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/artworks/whispers-of-gold.jpg"
          alt="Featured artwork by Remi Sohi"
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Decorative Line */}
        <div 
          className={cn(
            'w-px h-20 bg-gradient-to-b from-transparent via-gold to-transparent mx-auto mb-12 transition-all duration-1000',
            isLoaded ? 'opacity-100' : 'opacity-0'
          )}
        />

        {/* Headline */}
        <h1 
          className={cn(
            'text-4xl md:text-6xl lg:text-7xl font-light tracking-wide text-foreground mb-6 transition-all duration-1000 delay-200',
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          <span className="block text-balance">Where Art Meets</span>
          <span className="block italic text-gold mt-2">Timeless Elegance</span>
        </h1>

        {/* Subtitle */}
        <p 
          className={cn(
            'max-w-2xl mx-auto text-lg md:text-xl text-foreground/60 font-light leading-relaxed mb-12 transition-all duration-1000 delay-400',
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          Discover the exclusive collection of original abstract artworks by Remi Sohi. 
          Each piece is a journey through emotion, light, and timeless beauty.
        </p>

        {/* CTA Buttons */}
        <div 
          className={cn(
            'flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-600',
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          <Link
            href="#gallery"
            className="group relative px-10 py-4 bg-foreground text-background text-sm tracking-widest uppercase overflow-hidden transition-all duration-500 hover:bg-gold"
          >
            <span className="relative z-10">View Collection</span>
          </Link>
          
          <Link
            href="#about"
            className="px-10 py-4 border border-gold/40 text-foreground text-sm tracking-widest uppercase hover:bg-gold/10 transition-all duration-500"
          >
            About the Artist
          </Link>
        </div>

        {/* Decorative Bottom Line */}
        <div 
          className={cn(
            'w-px h-20 bg-gradient-to-b from-gold via-gold/50 to-transparent mx-auto mt-12 transition-all duration-1000 delay-800',
            isLoaded ? 'opacity-100' : 'opacity-0'
          )}
        />
      </div>

      {/* Scroll Indicator */}
      <div 
        className={cn(
          'absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-1000 delay-1000',
          isLoaded ? 'opacity-100' : 'opacity-0'
        )}
      >
        <span className="text-xs tracking-[0.3em] text-foreground/40 uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-gold to-transparent animate-pulse" />
      </div>
    </section>
  )
}
