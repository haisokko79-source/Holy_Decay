export type Category = 'shirt' | 'accessories' | 'limited'

export interface Collection {
  id: string
  category: Category
  /**
   * Product photos, paths relative to /images/. The first is the cover shown on cards;
   * the rest are the other angles shown in the product page gallery.
   * Suggested home for real photos: public/images/products/<id>/01.jpg, 02.jpg, ...
   */
  images: string[]
  alt: string
  badge: string
  title: string
  subtitle: string
  /** Starting price, in CURRENCY units. */
  priceFrom: number
}

export const CURRENCY = 'USD'

const priceFormat = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: CURRENCY,
  maximumFractionDigits: 0,
})

export const formatPrice = (amount: number) => priceFormat.format(amount)

// TODO: แทนด้วยรูปสินค้าจริงแต่ละมุม — stand-in angles so the gallery can be tried out.
const placeholderAngles = ['art-of-fashion-02.avif', 'art-of-fashion-03.avif']

export const collections: Collection[] = [
  { id: 'urban-edge', category: 'shirt', images: ['urban-edge.avif', ...placeholderAngles], alt: 'Urban Edge Shirt Collection', badge: 'New Arrival', title: 'Urban Edge', subtitle: 'Shirt Collection', priceFrom: 299 },
  { id: 'midnight-luxe', category: 'limited', images: ['midnight-luxe.avif', ...placeholderAngles], alt: 'Midnight Luxe Limited Edition', badge: 'Limited', title: 'Midnight Luxe', subtitle: 'Exclusive Drop', priceFrom: 899 },
  { id: 'neo-classic', category: 'shirt', images: ['neo-classic.avif', ...placeholderAngles], alt: 'Neo Classic Essential Shirts', badge: 'Bestseller', title: 'Neo Classic', subtitle: 'Essential Shirts', priceFrom: 399 },
  { id: 'accent-pieces', category: 'accessories', images: ['accent-pieces.avif', ...placeholderAngles], alt: 'Accent Pieces Accessories', badge: 'Trending', title: 'Accent Pieces', subtitle: 'Accessories', priceFrom: 149 },
  { id: 'spring-bloom', category: 'shirt', images: ['spring-bloom.avif', ...placeholderAngles], alt: 'Spring Bloom Spring Shirts', badge: 'Pre-Order', title: 'Spring Bloom', subtitle: 'Spring Shirts', priceFrom: 249 },
  { id: 'street-rebel', category: 'shirt', images: ['street-rebel.avif', ...placeholderAngles], alt: 'Street Rebel Streetwear Shirts', badge: 'Hot', title: 'Street Rebel', subtitle: 'Streetwear Shirts', priceFrom: 199 },
  { id: 'avant-garde', category: 'limited', images: ['avant-garde.avif', ...placeholderAngles], alt: 'Avant Garde Art Meets Fashion', badge: 'Exclusive', title: 'Avant Garde', subtitle: 'Art Meets Fashion', priceFrom: 1299 },
  { id: 'minimal-chic', category: 'accessories', images: ['minimal-chic.avif', ...placeholderAngles], alt: 'Minimal Chic Timeless Accessories', badge: 'Essentials', title: 'Minimal Chic', subtitle: 'Timeless Accessories', priceFrom: 89 },
]

export const getCollection = (id: string | undefined) => collections.find((c) => c.id === id)

export const imageUrl = (path: string) => `/images/${path}`

export const categoryTabs: { key: 'all' | Category; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'shirt', label: 'Shirt' },
  { key: 'accessories', label: 'Accessories' },
  { key: 'limited', label: 'Limited Edition' },
]

export const heroSlides = [
  { image: 'noir-fashion-hero-01.jpg', alt: 'Fashion Model 1' },
  { image: 'noir-fashion-hero-02.avif', alt: 'Fashion Model 2' },
  { image: 'noir-fashion-hero-03.avif', alt: 'Fashion Model 3' },
]

export const testimonials = [
  { initial: 'S', name: 'Sarah Chen', role: 'Fashion Blogger', quote: 'Holy Decay has completely transformed my wardrobe. The quality and attention to detail is unmatched. Every piece feels like a work of art.' },
  { initial: 'M', name: 'Marcus Rodriguez', role: 'Creative Director', quote: "The sustainable approach combined with luxury design is exactly what I was looking for. Holy Decay proves you don't have to compromise." },
  { initial: 'A', name: 'Alexandra Kim', role: 'Entrepreneur', quote: "I've been a customer for three years now, and each collection keeps exceeding my expectations. The fit and quality are consistently outstanding." },
]

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'collections', label: 'Collections' },
  { id: 'featured', label: 'Featured' },
  { id: 'contact', label: 'Contact' },
]
