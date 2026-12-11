export type Category = 'women' | 'men' | 'accessories' | 'limited'

export interface Collection {
  id: string
  category: Category
  image: string
  alt: string
  badge: string
  title: string
  subtitle: string
  price: string
}

export const collections: Collection[] = [
  { id: 'urban-edge', category: 'women', image: 'urban-edge.avif', alt: "Urban Edge Women's Collection", badge: 'New Arrival', title: 'Urban Edge', subtitle: "Women's Collection", price: 'From $299' },
  { id: 'midnight-luxe', category: 'limited', image: 'midnight-luxe.avif', alt: 'Midnight Luxe Limited Edition', badge: 'Limited', title: 'Midnight Luxe', subtitle: 'Exclusive Drop', price: 'From $899' },
  { id: 'neo-classic', category: 'men', image: 'neo-classic.avif', alt: "Neo Classic Men's Essentials", badge: 'Bestseller', title: 'Neo Classic', subtitle: "Men's Essentials", price: 'From $399' },
  { id: 'accent-pieces', category: 'accessories', image: 'accent-pieces.avif', alt: 'Accent Pieces Accessories', badge: 'Trending', title: 'Accent Pieces', subtitle: 'Accessories', price: 'From $149' },
  { id: 'spring-bloom', category: 'women', image: 'spring-bloom.avif', alt: "Spring Bloom Women's Spring", badge: 'Pre-Order', title: 'Spring Bloom', subtitle: "Women's Spring", price: 'From $249' },
  { id: 'street-rebel', category: 'men', image: 'street-rebel.avif', alt: "Street Rebel Men's Streetwear", badge: 'Hot', title: 'Street Rebel', subtitle: "Men's Streetwear", price: 'From $199' },
  { id: 'avant-garde', category: 'limited', image: 'avant-garde.avif', alt: 'Avant Garde Art Meets Fashion', badge: 'Exclusive', title: 'Avant Garde', subtitle: 'Art Meets Fashion', price: 'From $1,299' },
  { id: 'minimal-chic', category: 'accessories', image: 'minimal-chic.avif', alt: 'Minimal Chic Timeless Accessories', badge: 'Essentials', title: 'Minimal Chic', subtitle: 'Timeless Accessories', price: 'From $89' },
]

export const categoryTabs: { key: 'all' | Category; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'women', label: 'Women' },
  { key: 'men', label: 'Men' },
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
