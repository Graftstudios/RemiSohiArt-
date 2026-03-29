'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section 
      ref={sectionRef}
      id="about" 
      className="py-24 md:py-32 bg-muted/30"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div 
            className={cn(
              'relative aspect-[4/5] transition-all duration-1000',
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            )}
          >
            <div className="absolute inset-0 border border-gold/20 -translate-x-4 -translate-y-4" />
            <Image
              src="/artworks/emergence.jpg"
              alt="Remi Sohi in the studio"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute bottom-0 right-0 translate-x-4 translate-y-4 bg-background p-6 border border-gold/20">
              <p className="text-xs tracking-[0.2em] text-gold uppercase">Est. 2015</p>
              <p className="text-sm text-foreground/60 mt-1">Creating Art</p>
            </div>
          </div>

          {/* Content */}
          <div 
            className={cn(
              'transition-all duration-1000 delay-300',
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            )}
          >
            <p className="text-xs tracking-[0.3em] text-gold uppercase mb-4">About the Artist</p>
            <h2 className="text-4xl md:text-5xl font-light tracking-wide text-foreground mb-8">
              Remi Sohi
            </h2>
            
            <div className="space-y-6 text-foreground/70 leading-relaxed">
              <p>
                Remi Sohi is a contemporary abstract artist whose work explores the intersection of 
                emotion, light, and timeless beauty. With a career spanning over a decade, Remi 
                has developed a distinctive style that combines classical techniques with modern 
                sensibilities.
              </p>
              <p>
                Each piece in the collection is born from a deep connection to the human experience
                &mdash;the quiet moments of reflection, the raw intensity of emotion, and the endless 
                pursuit of beauty in all its forms. Working primarily in oils, acrylics, and mixed 
                media, Remi creates works that invite viewers into contemplative dialogue.
              </p>
              <p>
                Remi&apos;s work has been featured in galleries across North America and Europe, and 
                is held in private collections worldwide. The artist continues to push creative 
                boundaries while maintaining an unwavering commitment to craftsmanship and 
                emotional authenticity.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-border">
              <div>
                <p className="text-3xl md:text-4xl font-light text-foreground">10+</p>
                <p className="text-xs tracking-wider text-foreground/50 uppercase mt-2">Years Creating</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-light text-foreground">200+</p>
                <p className="text-xs tracking-wider text-foreground/50 uppercase mt-2">Original Works</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-light text-foreground">50+</p>
                <p className="text-xs tracking-wider text-foreground/50 uppercase mt-2">Private Collections</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
