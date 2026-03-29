'use client'

import { useState } from 'react'
import Link from 'next/link'
import { type Artwork } from '@/lib/artwork-store'
import { ArtworkCard } from '@/components/artwork-card'
import { ArtworkModal } from '@/components/artwork-modal'

interface GalleryPreviewProps {
  artworks: Artwork[]
}

export function GalleryPreview({ artworks }: GalleryPreviewProps) {
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Show only first 6 artworks on homepage
  const previewArtworks = artworks.slice(0, 6)

  const handleArtworkClick = (artwork: Artwork) => {
    setSelectedArtwork(artwork)
    setIsModalOpen(true)
  }

  return (
    <section id="gallery" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.3em] text-gold uppercase mb-3">The Collection</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-wide text-foreground">
            Original Artworks
          </h2>
        </div>

        {/* Artwork Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {previewArtworks.map((artwork, index) => (
            <ArtworkCard
              key={artwork.id}
              artwork={artwork}
              onClick={() => handleArtworkClick(artwork)}
              index={index}
            />
          ))}
        </div>

        {/* View All Link */}
        {artworks.length > 6 && (
          <div className="text-center mt-12">
            <Link
              href="/gallery"
              className="inline-block px-8 py-3 border border-foreground/20 text-foreground text-xs tracking-widest uppercase hover:border-gold hover:text-gold transition-all duration-300"
            >
              View All Works
            </Link>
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
