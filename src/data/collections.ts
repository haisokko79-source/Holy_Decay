export type Category = 'shirt' | 'accessories' | 'limited'

export interface Collection {
  id: string
  category: Category
  image: string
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

export const collections: Collection[] = [
  { id: 'urban-edge', category: 'shirt', image: 'urban-edge.avif', alt: 'Urban Edge Shirt Collection', badge: 'New Arrival', title: 'Urban Edge', subtitle: 'Shirt Collection', priceFrom: 299 },
  { id: 'midnight-luxe', category: 'limited', image: 'midnight-luxe.avif', alt: 'Midnight Luxe Limited Edition', badge: 'Limited', title: 'Midnight Luxe', subtitle: 'Exclusive Drop', priceFrom: 899 },
  { id: 'neo-classic', category: 'shirt', image: 'neo-classic.avif', alt: 'Neo Classic Essential Shirts', badge: 'Bestseller', title: 'Neo Classic', subtitle: 'Essential Shirts', priceFrom: 399 },
  { id: 'accent-pieces', category: 'accessories', image: 'accent-pieces.avif', alt: 'Accent Pieces Accessories', badge: 'Trending', title: 'Accent Pieces', subtitle: 'Accessories', priceFrom: 149 },
  { id: 'spring-bloom', category: 'shirt', image: 'spring-bloom.avif', alt: 'Spring Bloom Spring Shirts', badge: 'Pre-Order', title: 'Spring Bloom', subtitle: 'Spring Shirts', priceFrom: 249 },
  { id: 'street-rebel', category: 'shirt', image: 'street-rebel.avif', alt: 'Street Rebel Streetwear Shirts', badge: 'Hot', title: 'Street Rebel', subtitle: 'Streetwear Shirts', priceFrom: 199 },
  { id: 'avant-garde', category: 'limited', image: 'avant-garde.avif', alt: 'Avant Garde Art Meets Fashion', badge: 'Exclusive', title: 'Avant Garde', subtitle: 'Art Meets Fashion', priceFrom: 1299 },
  { id: 'minimal-chic', category: 'accessories', image: 'minimal-chic.avif', alt: 'Minimal Chic Timeless Accessories', badge: 'Essentials', title: 'Minimal Chic', subtitle: 'Timeless Accessories', priceFrom: 89 },
]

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
