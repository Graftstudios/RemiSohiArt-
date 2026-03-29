'use client'

import { useState, useMemo } from 'react'
import { type Artwork } from '@/lib/artwork-store'
import { ArtworkCard } from '@/components/artwork-card'
import { ArtworkModal } from '@/components/artwork-modal'
import { cn } from '@/lib/utils'

interface GallerySectionProps {
  artworks: Artwork[]
}

const categories = [
  { id: 'all', name: 'All Works' },
  { id: 'paintings', name: 'Paintings' },
  { id: 'sculptures', name: 'Sculptures' },
  { id: 'mixed-media', name: 'Mixed Media' },
  { id: 'limited-editions', name: 'Limited Editions' },
]

export function GallerySection({ artworks }: GallerySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const filteredArtworks = useMemo(() => {
    if (selectedCategory === 'all') return artworks
    return artworks.filter(artwork => artwork.category === selectedCategory)
  }, [artworks, selectedCategory])

  const handleArtworkClick = (artwork: Artwork) => {
    setSelectedArtwork(artwork)
    setIsModalOpen(true)
  }

  return (
    <section id="gallery" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] text-gold uppercase mb-4">The Collection</p>
          <h2 className="text-4xl md:text-5xl font-light tracking-wide text-foreground mb-6">
            Original Artworks
          </h2>
          <p className="max-w-xl mx-auto text-foreground/60 leading-relaxed">
            Each piece in this collection represents a unique vision, crafted with passion and precision. 
            Explore works that speak to the soul.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={cn(
                'px-4 md:px-6 py-2 text-xs md:text-sm tracking-wider uppercase transition-all duration-300',
                selectedCategory === category.id
                  ? 'bg-foreground text-background'
                  : 'border border-border text-foreground/60 hover:border-gold hover:text-gold'
              )}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Artwork Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredArtworks.map((artwork, index) => (
            <ArtworkCard
              key={artwork.id}
              artwork={artwork}
              onClick={() => handleArtworkClick(artwork)}
              index={index}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredArtworks.length === 0 && (
          <div className="text-center py-16">
            <p className="text-foreground/50">No artworks in this category yet.</p>
          </div>
        )}
      </div>

      {/* Artwork Modal */}
      <ArtworkModal
        artwork={selectedArtwork}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  )
}
