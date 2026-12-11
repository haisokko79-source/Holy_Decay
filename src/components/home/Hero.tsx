import { useCallback, useEffect, useState } from 'react'
import { heroSlides } from '../../data/collections'

export function Hero() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)

  const next = useCallback(() => setCurrent((c) => (c + 1) % heroSlides.length), [])

  useEffect(() => {
    if (paused) return
    const id = setInterval(next, 4000)
    return () => clearInterval(id)
  }, [paused, next, current])

  return (
    <section className="hero" id="home">
      <div className="hero-bg"></div>
      <div className="hero-container">
        <div className="hero-left">
          <div className="hero-badge">New Collection 2027</div>
          <h1 className="hero-title">
            <span className="line"><span>Redefine</span></span>
            <span className="line"><span>Your <span className="accent">Style</span></span></span>
            <span className="line"><span>Revolution</span></span>
          </h1>
          <p className="hero-description">
            Discover our avant-garde collection where high fashion meets street culture.
            Each piece tells a story of rebellion, elegance, and innovation.
          </p>
          <div className="hero-stats">
            <div className="stat"><span className="stat-number">500+</span><span className="stat-label">Exclusive Pieces</span></div>
            <div className="stat"><span className="stat-number">48H</span><span className="stat-label">Fast Delivery</span></div>
            <div className="stat"><span className="stat-number">100%</span><span className="stat-label">Sustainable</span></div>
          </div>
          <div className="cta-group">
            <a href="#collections" className="cta-button primary">Explore Collection</a>
            <a href="#featured" className="cta-button outline">Watch Runway</a>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-image-wrapper">
            <div
              className="hero-carousel"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              {heroSlides.map((slide, i) => (
                <div key={slide.image} className={`carousel-slide${i === current ? ' active' : ''}`}>
                  <img
                    src={`/images/${slide.image}`}
                    alt={slide.alt}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    fetchPriority={i === 0 ? 'high' : 'auto'}
                    decoding="async"
                  />
                </div>
              ))}
              <div className="carousel-overlay"></div>
              <div className="carousel-indicators">
                {heroSlides.map((slide, i) => (
                  <button
                    key={slide.image}
                    type="button"
                    className={`indicator${i === current ? ' active' : ''}`}
                    aria-label={`Show slide ${i + 1} of ${heroSlides.length}`}
                    aria-current={i === current ? 'true' : undefined}
                    onClick={() => setCurrent(i)}
                  ></button>
                ))}
              </div>
            </div>
            <div className="floating-tags">
              <div className="tag">Limited Edition</div>
              <div className="tag">Handcrafted</div>
              <div className="tag">Premium Quality</div>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-indicator"><span></span></div>
    </section>
  )
}
