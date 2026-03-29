'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

export function CommissionsSection() {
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
      id="commissions" 
      className="py-24 md:py-32 bg-foreground text-background relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 border border-gold rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 border border-gold rounded-full" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <p 
          className={cn(
            'text-xs tracking-[0.3em] text-gold uppercase mb-4 transition-all duration-700',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}
        >
          Custom Creations
        </p>
        
        <h2 
          className={cn(
            'text-4xl md:text-5xl lg:text-6xl font-light tracking-wide mb-8 transition-all duration-700 delay-100',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}
        >
          Commission a <span className="italic text-gold">Unique</span> Piece
        </h2>
        
        <p 
          className={cn(
            'text-lg md:text-xl text-background/70 leading-relaxed mb-12 max-w-2xl mx-auto transition-all duration-700 delay-200',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}
        >
          Transform your vision into a bespoke work of art. Remi works closely with collectors 
          to create one-of-a-kind pieces that reflect your personal aesthetic and story.
        </p>

        {/* Process Steps */}
        <div 
          className={cn(
            'grid md:grid-cols-3 gap-8 mb-12 transition-all duration-700 delay-300',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}
        >
          <div className="p-6 border border-gold/30">
            <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center border border-gold text-gold text-lg">
              01
            </div>
            <h3 className="text-lg font-light tracking-wide mb-2">Consultation</h3>
            <p className="text-sm text-background/60">
              Share your vision, space requirements, and artistic preferences.
            </p>
          </div>
          
          <div className="p-6 border border-gold/30">
            <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center border border-gold text-gold text-lg">
              02
            </div>
            <h3 className="text-lg font-light tracking-wide mb-2">Creation</h3>
            <p className="text-sm text-background/60">
              Watch your piece come to life with regular progress updates.
            </p>
          </div>
          
          <div className="p-6 border border-gold/30">
            <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center border border-gold text-gold text-lg">
              03
            </div>
            <h3 className="text-lg font-light tracking-wide mb-2">Delivery</h3>
            <p className="text-sm text-background/60">
              Receive your finished artwork with white-glove shipping worldwide.
            </p>
          </div>
        </div>

        <a
          href="#contact"
          className={cn(
            'inline-block px-10 py-4 bg-gold text-foreground text-sm tracking-widest uppercase hover:bg-gold-muted transition-all duration-300',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}
          style={{ transitionDelay: '400ms' }}
        >
          Start Your Commission
        </a>
      </div>
    </section>
  )
}
