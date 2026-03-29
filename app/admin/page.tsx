'use client'

import React from "react"

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, Plus, Pencil, Trash2, Eye, EyeOff, Upload, X } from 'lucide-react'
import { type Artwork, initialArtworks, formatPrice } from '@/lib/artwork-store'
import { cn } from '@/lib/utils'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function AdminPage() {
  const [artworks, setArtworks] = useState<Artwork[]>(initialArtworks)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [editingArtwork, setEditingArtwork] = useState<Artwork | null>(null)
  const [previewImage, setPreviewImage] = useState<string | null>(null)

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this artwork?')) {
      setArtworks(artworks.filter(a => a.id !== id))
    }
  }

  const handleToggleSold = (id: string) => {
    setArtworks(artworks.map(a => 
      a.id === id ? { ...a, sold: !a.sold } : a
    ))
  }

  const handleToggleFeatured = (id: string) => {
    setArtworks(artworks.map(a => 
      a.id === id ? { ...a, featured: !a.featured } : a
    ))
  }

  const handleSave = (artwork: Artwork) => {
    if (editingArtwork) {
      setArtworks(artworks.map(a => a.id === artwork.id ? artwork : a))
    } else {
      setArtworks([...artworks, { ...artwork, id: Date.now().toString() }])
    }
    setIsAddModalOpen(false)
    setEditingArtwork(null)
  }

  const stats = {
    total: artworks.length,
    available: artworks.filter(a => !a.sold).length,
    sold: artworks.filter(a => a.sold).length,
    totalValue: artworks.filter(a => !a.sold).reduce((sum, a) => sum + a.price, 0)
  }

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-background border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link 
                href="/"
                className="flex items-center gap-2 text-foreground/60 hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm">Back to Site</span>
              </Link>
              <div className="w-px h-6 bg-border" />
              <h1 className="text-lg font-light tracking-wide">Admin Dashboard</h1>
            </div>
            
            <button
              onClick={() => {
                setEditingArtwork(null)
                setIsAddModalOpen(true)
              }}
              className="flex items-center gap-2 px-4 py-2 bg-foreground text-background text-sm tracking-wider hover:bg-gold transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Artwork
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-background p-6 border border-border">
            <p className="text-xs tracking-wider text-foreground/50 uppercase mb-1">Total Artworks</p>
            <p className="text-3xl font-light text-foreground">{stats.total}</p>
          </div>
          <div className="bg-background p-6 border border-border">
            <p className="text-xs tracking-wider text-foreground/50 uppercase mb-1">Available</p>
            <p className="text-3xl font-light text-foreground">{stats.available}</p>
          </div>
          <div className="bg-background p-6 border border-border">
            <p className="text-xs tracking-wider text-foreground/50 uppercase mb-1">Sold</p>
            <p className="text-3xl font-light text-foreground">{stats.sold}</p>
          </div>
          <div className="bg-background p-6 border border-border">
            <p className="text-xs tracking-wider text-foreground/50 uppercase mb-1">Portfolio Value</p>
            <p className="text-3xl font-light text-foreground">{formatPrice(stats.totalValue)}</p>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="artworks" className="space-y-6">
          <TabsList className="bg-background border border-border">
            <TabsTrigger value="artworks">Artworks</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="artworks">
            {/* Artwork Table */}
            <div className="bg-background border border-border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50 border-b border-border">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs tracking-wider text-foreground/60 uppercase">Artwork</th>
                      <th className="px-6 py-4 text-left text-xs tracking-wider text-foreground/60 uppercase">Category</th>
                      <th className="px-6 py-4 text-left text-xs tracking-wider text-foreground/60 uppercase">Price</th>
                      <th className="px-6 py-4 text-left text-xs tracking-wider text-foreground/60 uppercase">Status</th>
                      <th className="px-6 py-4 text-right text-xs tracking-wider text-foreground/60 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {artworks.map((artwork) => (
                      <tr key={artwork.id} className="hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-4">
                            <div className="relative w-16 h-16 bg-muted">
                              <Image
                                src={artwork.image || "/placeholder.svg"}
                                alt={artwork.title}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{artwork.title}</p>
                              <p className="text-sm text-foreground/50">{artwork.medium}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-foreground/70 capitalize">
                            {artwork.category.replace('-', ' ')}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm font-medium text-foreground">
                            {formatPrice(artwork.price)}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <span className={cn(
                              'px-2 py-1 text-xs tracking-wider uppercase',
                              artwork.sold 
                                ? 'bg-foreground/10 text-foreground/60' 
                                : 'bg-gold/20 text-gold'
                            )}>
                              {artwork.sold ? 'Sold' : 'Available'}
                            </span>
                            {artwork.featured && (
                              <span className="px-2 py-1 text-xs tracking-wider uppercase bg-gold text-foreground">
                                Featured
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleToggleFeatured(artwork.id)}
                              className={cn(
                                'p-2 transition-colors',
                                artwork.featured ? 'text-gold' : 'text-foreground/40 hover:text-foreground'
                              )}
                              title={artwork.featured ? 'Remove from featured' : 'Add to featured'}
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleToggleSold(artwork.id)}
                              className={cn(
                                'p-2 transition-colors',
                                artwork.sold ? 'text-foreground/40' : 'text-foreground/40 hover:text-foreground'
                              )}
                              title={artwork.sold ? 'Mark as available' : 'Mark as sold'}
                            >
                              {artwork.sold ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                            <button
                              onClick={() => {
                                setEditingArtwork(artwork)
                                setPreviewImage(artwork.image)
                                setIsAddModalOpen(true)
                              }}
                              className="p-2 text-foreground/40 hover:text-foreground transition-colors"
                              title="Edit"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(artwork.id)}
                              className="p-2 text-foreground/40 hover:text-destructive transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="orders">
            <div className="bg-background border border-border p-12 text-center">
              <p className="text-foreground/50 mb-4">No orders yet.</p>
              <p className="text-sm text-foreground/40">
                Connect Stripe or PayPal to start accepting payments.
              </p>
            </div>
          </TabsContent>

          <TabsContent value="settings">
            <div className="bg-background border border-border p-8 space-y-8">
              <div>
                <h3 className="text-lg font-light mb-4">Payment Integrations</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-border">
                    <div>
                      <p className="font-medium">Stripe</p>
                      <p className="text-sm text-foreground/50">Accept credit cards and Apple Pay</p>
                    </div>
                    <button className="px-4 py-2 border border-gold/50 text-sm tracking-wider hover:bg-gold hover:text-background transition-all">
                      Connect
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-4 border border-border">
                    <div>
                      <p className="font-medium">PayPal</p>
                      <p className="text-sm text-foreground/50">Accept PayPal payments</p>
                    </div>
                    <button className="px-4 py-2 border border-gold/50 text-sm tracking-wider hover:bg-gold hover:text-background transition-all">
                      Connect
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-4 border border-border">
                    <div>
                      <p className="font-medium">Crypto (NuBlock)</p>
                      <p className="text-sm text-foreground/50">Accept cryptocurrency payments</p>
                    </div>
                    <button className="px-4 py-2 border border-gold/50 text-sm tracking-wider hover:bg-gold hover:text-background transition-all">
                      Connect
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Add/Edit Artwork Modal */}
      <ArtworkFormModal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false)
          setEditingArtwork(null)
          setPreviewImage(null)
        }}
        artwork={editingArtwork}
        previewImage={previewImage}
        setPreviewImage={setPreviewImage}
        onSave={handleSave}
      />
    </div>
  )
}

interface ArtworkFormModalProps {
  isOpen: boolean
  onClose: () => void
  artwork: Artwork | null
  previewImage: string | null
  setPreviewImage: (image: string | null) => void
  onSave: (artwork: Artwork) => void
}

function ArtworkFormModal({ 
  isOpen, 
  onClose, 
  artwork, 
  previewImage, 
  setPreviewImage,
  onSave 
}: ArtworkFormModalProps) {
  const [formData, setFormData] = useState<Partial<Artwork>>(
    artwork || {
      title: '',
      description: '',
      price: 5000,
      dimensions: '',
      medium: '',
      year: new Date().getFullYear(),
      category: 'paintings',
      image: '',
      sold: false,
      featured: false
    }
  )

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const result = event.target?.result as string
        setPreviewImage(result)
        setFormData({ ...formData, image: result })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({
      id: artwork?.id || '',
      title: formData.title || '',
      description: formData.description || '',
      price: formData.price || 0,
      dimensions: formData.dimensions || '',
      medium: formData.medium || '',
      year: formData.year || new Date().getFullYear(),
      category: formData.category || 'paintings',
      image: previewImage || formData.image || '/artworks/placeholder.jpg',
      sold: formData.sold || false,
      featured: formData.featured || false
    })
  }

  // Reset form when artwork changes
  useState(() => {
    if (artwork) {
      setFormData(artwork)
    }
  })

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-background border-gold/20">
        <DialogHeader>
          <DialogTitle className="text-2xl font-light">
            {artwork ? 'Edit Artwork' : 'Add New Artwork'}
          </DialogTitle>
          <DialogDescription>
            Fill in the details below to {artwork ? 'update' : 'add'} this artwork to your collection.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {/* Image Upload */}
          <div>
            <label className="block text-xs tracking-wider text-foreground/60 uppercase mb-2">
              Artwork Image
            </label>
            <div className="relative aspect-video bg-muted border-2 border-dashed border-border hover:border-gold/50 transition-colors">
              {previewImage ? (
                <>
                  <Image
                    src={previewImage || "/placeholder.svg"}
                    alt="Preview"
                    fill
                    className="object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewImage(null)
                      setFormData({ ...formData, image: '' })
                    }}
                    className="absolute top-2 right-2 p-2 bg-foreground text-background rounded-full hover:bg-destructive transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <label className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer">
                  <Upload className="w-8 h-8 text-foreground/40 mb-2" />
                  <span className="text-sm text-foreground/60">Click to upload image</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs tracking-wider text-foreground/60 uppercase mb-2">
                Title
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-3 bg-background border border-border focus:border-gold outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs tracking-wider text-foreground/60 uppercase mb-2">
                Category
              </label>
              <select
                required
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as Artwork['category'] })}
                className="w-full px-4 py-3 bg-background border border-border focus:border-gold outline-none transition-colors"
              >
                <option value="paintings">Paintings</option>
                <option value="sculptures">Sculptures</option>
                <option value="mixed-media">Mixed Media</option>
                <option value="limited-editions">Limited Editions</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs tracking-wider text-foreground/60 uppercase mb-2">
              Description
            </label>
            <textarea
              required
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-3 bg-background border border-border focus:border-gold outline-none transition-colors resize-none"
            />
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs tracking-wider text-foreground/60 uppercase mb-2">
                Price ($)
              </label>
              <input
                type="number"
                required
                min={1000}
                step={500}
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) })}
                className="w-full px-4 py-3 bg-background border border-border focus:border-gold outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs tracking-wider text-foreground/60 uppercase mb-2">
                Dimensions
              </label>
              <input
                type="text"
                required
                placeholder={'24" x 36"'}
                value={formData.dimensions}
                onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
                className="w-full px-4 py-3 bg-background border border-border focus:border-gold outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs tracking-wider text-foreground/60 uppercase mb-2">
                Year
              </label>
              <input
                type="number"
                required
                min={2000}
                max={new Date().getFullYear()}
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
                className="w-full px-4 py-3 bg-background border border-border focus:border-gold outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs tracking-wider text-foreground/60 uppercase mb-2">
              Medium
            </label>
            <input
              type="text"
              required
              placeholder="Oil on Canvas"
              value={formData.medium}
              onChange={(e) => setFormData({ ...formData, medium: e.target.value })}
              className="w-full px-4 py-3 bg-background border border-border focus:border-gold outline-none transition-colors"
            />
          </div>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="w-4 h-4 accent-gold"
              />
              <span className="text-sm">Featured artwork</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.sold}
                onChange={(e) => setFormData({ ...formData, sold: e.target.checked })}
                className="w-4 h-4 accent-gold"
              />
              <span className="text-sm">Mark as sold</span>
            </label>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 border border-border text-sm tracking-wider uppercase hover:border-foreground transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 bg-foreground text-background text-sm tracking-wider uppercase hover:bg-gold transition-colors"
            >
              {artwork ? 'Save Changes' : 'Add Artwork'}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
