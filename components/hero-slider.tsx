'use client'

import React from "react"

import { useEffect, useState, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const slides = [
  {
    image: '/artworks/whispers-of-gold.jpg',
    title: 'Whispers of Gold',
    subtitle: 'Abstract Expressionism'
  },
  {
    image: '/artworks/emergence.jpg',
    title: 'Emergence',
    subtitle: 'Oil on Linen'
  },
  {
    image: '/artworks/ethereal-dawn.jpg',
    title: 'Ethereal Dawn',
    subtitle: 'Mixed Media'
  }
]

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)

  const minSwipeDistance = 50

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }, [])

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > minSwipeDistance
    const isRightSwipe = distance < -minSwipeDistance
    if (isLeftSwipe) nextSlide()
    if (isRightSwipe) prevSlide()
  }

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isPaused) return
    const interval = setInterval(nextSlide, 5000)
    return () => clearInterval(interval)
  }, [isPaused, nextSlide])

  return (
    <section 
      className="relative h-[100svh] min-h-[600px] flex items-center justify-center overflow-hidden touch-pan-y"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* Sliding Images */}
      {slides.map((slide, index) => (
        <div
          key={slide.image}
          className={cn(
            'absolute inset-0 transition-all duration-1000 ease-in-out',
            index === currentSlide 
              ? 'opacity-100 scale-100' 
              : 'opacity-0 scale-105'
          )}
        >
          <Image
            src={slide.image || "/placeholder.svg"}
            alt={slide.title}
            fill
            className="object-cover"
            priority={index === 0}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background/80" />
        </div>
      ))}

      {/* Navigation Arrows - Desktop */}
      <button
        onClick={prevSlide}
        className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 items-center justify-center border border-foreground/20 bg-background/20 backdrop-blur-sm text-foreground/70 hover:border-gold hover:text-gold transition-all duration-300"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={nextSlide}
        className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 items-center justify-center border border-foreground/20 bg-background/20 backdrop-blur-sm text-foreground/70 hover:border-gold hover:text-gold transition-all duration-300"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Content Overlay - Minimal, just the name */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Large Name */}
        <h1 
          className={cn(
            'text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-light tracking-[0.15em] text-foreground uppercase transition-all duration-1000',
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          Remi Sohi
        </h1>

        {/* Minimal CTA */}
        <div 
          className={cn(
            'mt-12 transition-all duration-1000 delay-300',
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          <Link
            href="/gallery"
            className="inline-block text-xs tracking-[0.2em] uppercase text-foreground/70 hover:text-foreground border-b border-foreground/30 hover:border-foreground pb-1 transition-all duration-300"
          >
            Discover All Works
          </Link>
        </div>
      </div>

      {/* Slide Indicators - Minimal dots */}
      <div 
        className={cn(
          'absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 transition-all duration-1000 delay-600',
          isLoaded ? 'opacity-100' : 'opacity-0'
        )}
      >
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={cn(
              'w-2 h-2 rounded-full transition-all duration-300',
              index === currentSlide 
                ? 'bg-foreground' 
                : 'bg-foreground/30 hover:bg-foreground/50'
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>


    </section>
  )
}
