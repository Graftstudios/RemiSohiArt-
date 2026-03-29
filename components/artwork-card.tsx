'use client'

import Image from 'next/image'
import { type Artwork, formatPrice } from '@/lib/artwork-store'
import { cn } from '@/lib/utils'

interface ArtworkCardProps {
  artwork: Artwork
  onClick: () => void
  index: number
}

export function ArtworkCard({ artwork, onClick, index }: ArtworkCardProps) {
  return (
    <button
      onClick={onClick}
      className="group relative aspect-[4/5] overflow-hidden bg-muted cursor-pointer text-left"
      style={{
        animationDelay: `${index * 100}ms`,
      }}
    >
      {/* Image */}
      <Image
        src={artwork.image || "/placeholder.svg"}
        alt={artwork.title}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-105"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
        <p className="text-xs tracking-[0.2em] text-gold uppercase mb-2">{artwork.medium}</p>
        <h3 className="text-xl font-light text-background mb-1">{artwork.title}</h3>
        <p className="text-sm text-background/70">{formatPrice(artwork.price)}</p>
      </div>

      {/* Sold Badge */}
      {artwork.sold && (
        <div className="absolute top-4 right-4 px-3 py-1 bg-foreground text-background text-xs tracking-wider uppercase">
          Sold
        </div>
      )}

      {/* Gold Corner Accent */}
      <div className={cn(
        'absolute top-0 left-0 w-12 h-12 transition-all duration-500',
        'border-t-2 border-l-2 border-transparent group-hover:border-gold'
      )} />
      <div className={cn(
        'absolute bottom-0 right-0 w-12 h-12 transition-all duration-500',
        'border-b-2 border-r-2 border-transparent group-hover:border-gold'
      )} />
    </button>
  )
}
