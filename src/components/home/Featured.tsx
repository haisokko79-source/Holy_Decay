import { testimonials } from '../../data/collections'
import { useInView } from '../../hooks/useInView'

const highlights = [
  { icon: '👑', title: 'Premium Quality', desc: 'Only the finest materials and fabrics make it into our collections' },
  { icon: '🌱', title: 'Sustainable', desc: 'Ethically sourced materials with carbon-neutral production' },
  { icon: '✨', title: 'Handcrafted', desc: 'Each piece is carefully crafted by skilled artisans' },
]

const gallery = [
  { image: 'art-of-fashion-01.avif', alt: 'Fashion Collection Showcase' },
  { image: 'art-of-fashion-02.avif', alt: 'Luxury Fashion Details' },
  { image: 'art-of-fashion-03.avif', alt: 'Artisan Craftsmanship' },
]

export function Featured() {
  const { ref, seen } = useInView<HTMLDivElement>()

  return (
    <section className="featured" id="featured">
      <div
        className="featured-container"
        ref={ref}
        style={seen ? { animation: 'fadeInUp 0.8s ease forwards' } : undefined}
      >
        <div className="featured-hero">
          <div className="featured-content">
            <span className="label">Crafted with Passion</span>
            <h2>The Art of Fashion</h2>
            <p>
              Where tradition meets innovation. Our master craftsmen blend centuries-old techniques with
              cutting-edge design to create pieces that transcend time and trends. This template is proudly
              crafted by TemplateMo, featuring beautiful imagery from Unsplash.
            </p>

            <div className="feature-highlights">
              {highlights.map((h) => (
                <div className="highlight-item" key={h.title}>
                  <div className="highlight-icon">{h.icon}</div>
                  <div className="highlight-title">{h.title}</div>
                  <div className="highlight-desc">{h.desc}</div>
                </div>
              ))}
            </div>

            <a href="#collections" className="feature-cta">Discover Our Craft</a>
          </div>

          <div className="featured-image-section">
            <div className="featured-image-grid">
              {gallery.map((g) => (
                <div className="featured-img" key={g.image}>
                  <img src={`/images/${g.image}`} alt={g.alt} loading="lazy" decoding="async" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="testimonials">
          <div className="testimonials-header">
            <h3>What Our Customers Say</h3>
            <p className="section-subtitle">Real stories from fashion enthusiasts</p>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((t) => (
              <div className="testimonial-card" key={t.name}>
                <div className="testimonial-rating">★★★★★</div>
                <div className="testimonial-quote">"{t.quote}"</div>
                <div className="testimonial-author">
                  <div className="author-avatar">{t.initial}</div>
                  <div className="author-info">
                    <h4>{t.name}</h4>
                    <p>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
