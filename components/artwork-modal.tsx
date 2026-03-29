'use client'

import Image from 'next/image'
import { type Artwork, formatPrice } from '@/lib/artwork-store'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { PaymentOptions } from '@/components/payment-options'

interface ArtworkModalProps {
  artwork: Artwork | null
  isOpen: boolean
  onClose: () => void
}

export function ArtworkModal({ artwork, isOpen, onClose }: ArtworkModalProps) {
  if (!artwork) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl p-0 overflow-hidden bg-background border-gold/20">
        <div className="grid md:grid-cols-2 gap-0">
          {/* Image */}
          <div className="relative aspect-square md:aspect-auto md:h-full bg-muted">
            <Image
              src={artwork.image || "/placeholder.svg"}
              alt={artwork.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {artwork.sold && (
              <div className="absolute top-4 left-4 px-4 py-2 bg-foreground text-background text-sm tracking-wider uppercase">
                Sold
              </div>
            )}
          </div>

          {/* Details */}
          <div className="p-8 md:p-10 flex flex-col">
            <DialogHeader className="space-y-4 text-left">
              <p className="text-xs tracking-[0.2em] text-gold uppercase">
                {artwork.category.replace('-', ' ')}
              </p>
              <DialogTitle className="text-3xl font-light tracking-wide">
                {artwork.title}
              </DialogTitle>
              <DialogDescription className="text-foreground/60 leading-relaxed">
                {artwork.description}
              </DialogDescription>
            </DialogHeader>

            <div className="mt-8 space-y-4 flex-1">
              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-4 py-6 border-y border-border">
                <div>
                  <p className="text-xs tracking-wider text-foreground/40 uppercase mb-1">Medium</p>
                  <p className="text-sm text-foreground">{artwork.medium}</p>
                </div>
                <div>
                  <p className="text-xs tracking-wider text-foreground/40 uppercase mb-1">Dimensions</p>
                  <p className="text-sm text-foreground">{artwork.dimensions}</p>
                </div>
                <div>
                  <p className="text-xs tracking-wider text-foreground/40 uppercase mb-1">Year</p>
                  <p className="text-sm text-foreground">{artwork.year}</p>
                </div>
                <div>
                  <p className="text-xs tracking-wider text-foreground/40 uppercase mb-1">Status</p>
                  <p className="text-sm text-foreground">{artwork.sold ? 'Sold' : 'Available'}</p>
                </div>
              </div>

              {/* Price */}
              <div className="py-4">
                <p className="text-xs tracking-wider text-foreground/40 uppercase mb-2">Price</p>
                <p className="text-3xl font-light text-foreground">{formatPrice(artwork.price)}</p>
              </div>
            </div>

            {/* Action Buttons */}
            {!artwork.sold ? (
              <PaymentOptions artwork={artwork} />
            ) : (
              <div className="mt-auto pt-6">
                <p className="text-center text-foreground/50 text-sm">
                  This piece has found its home. Contact us for similar works or commissions.
                </p>
                <button className="w-full mt-4 py-4 border border-gold/40 text-foreground text-sm tracking-widest uppercase hover:bg-gold/10 transition-all duration-300">
                  Inquire About Similar Works
                </button>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
