export interface Artwork {
  id: string
  title: string
  description: string
  price: number
  dimensions: string
  medium: string
  year: number
  category: 'paintings' | 'sculptures' | 'mixed-media' | 'limited-editions'
  image: string
  sold: boolean
  featured: boolean
}

// Initial mock artworks - in production, this would come from a database
export const initialArtworks: Artwork[] = [
  {
    id: '1',
    title: 'Ethereal Dawn',
    description: 'A captivating exploration of light and shadow, this piece captures the fleeting moments of early morning when the world exists between dreams and waking. The delicate interplay of warm gold and cool silver tones creates a sense of infinite possibility.',
    price: 12500,
    dimensions: '48" x 36"',
    medium: 'Oil on Canvas',
    year: 2024,
    category: 'paintings',
    image: '/artworks/ethereal-dawn.jpg',
    sold: false,
    featured: true
  },
  {
    id: '2',
    title: 'Silent Conversations',
    description: 'An intimate study of human connection in the modern age. Bold brushstrokes convey the unspoken dialogues that flow between souls, while the muted palette speaks to the quiet intensity of meaningful encounters.',
    price: 8500,
    dimensions: '36" x 24"',
    medium: 'Acrylic on Canvas',
    year: 2024,
    category: 'paintings',
    image: '/artworks/silent-conversations.jpg',
    sold: false,
    featured: true
  },
  {
    id: '3',
    title: 'Temporal Fragments',
    description: 'Time crystallized in form. This sculptural piece explores the nature of memory and its physical manifestation, using bronze and glass to represent the interplay between permanence and fragility.',
    price: 18000,
    dimensions: '24" x 18" x 12"',
    medium: 'Bronze and Glass',
    year: 2023,
    category: 'sculptures',
    image: '/artworks/temporal-fragments.jpg',
    sold: false,
    featured: true
  },
  {
    id: '4',
    title: 'Urban Requiem',
    description: 'A meditation on city life and its inherent contradictions. Layers of texture and color build a visual symphony that speaks to the beauty found within chaos, the peace within noise.',
    price: 15000,
    dimensions: '60" x 40"',
    medium: 'Mixed Media on Panel',
    year: 2024,
    category: 'mixed-media',
    image: '/artworks/urban-requiem.jpg',
    sold: false,
    featured: false
  },
  {
    id: '5',
    title: 'Infinite Reflection',
    description: 'Limited edition giclée print from the original masterwork. Each print is hand-signed and numbered, capturing the luminous quality of the original with archival precision.',
    price: 5000,
    dimensions: '30" x 20"',
    medium: 'Archival Giclée Print',
    year: 2024,
    category: 'limited-editions',
    image: '/artworks/infinite-reflection.jpg',
    sold: false,
    featured: false
  },
  {
    id: '6',
    title: 'Whispers of Gold',
    description: 'An opulent exploration of warmth and luxury. Gold leaf accents dance across a deep charcoal ground, creating a piece that shifts and transforms with the light throughout the day.',
    price: 16500,
    dimensions: '48" x 48"',
    medium: 'Oil and Gold Leaf on Canvas',
    year: 2024,
    category: 'paintings',
    image: '/artworks/whispers-of-gold.jpg',
    sold: false,
    featured: true
  },
  {
    id: '7',
    title: 'Emergence',
    description: 'A powerful statement piece that captures the moment of transformation. The figure seems to materialize from raw energy, speaking to themes of rebirth and personal evolution.',
    price: 20000,
    dimensions: '72" x 48"',
    medium: 'Oil on Linen',
    year: 2023,
    category: 'paintings',
    image: '/artworks/emergence.jpg',
    sold: true,
    featured: false
  },
  {
    id: '8',
    title: 'Solitude in Motion',
    description: 'The paradox of stillness within movement. This bronze sculpture captures a figure in perpetual dance, frozen in a moment of pure expression and emotional release.',
    price: 14000,
    dimensions: '36" x 12" x 12"',
    medium: 'Bronze',
    year: 2024,
    category: 'sculptures',
    image: '/artworks/solitude-in-motion.jpg',
    sold: false,
    featured: false
  }
]

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}
