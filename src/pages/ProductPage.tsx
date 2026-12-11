import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { collections, formatPrice, getCollection } from '../data/collections'
import { ProductCard } from '../components/product/ProductCard'
import { ProductGallery } from '../components/product/ProductGallery'

const SITE_TITLE = 'Holy Decay - Fashion Forward'

export function ProductPage() {
  const { id } = useParams()
  const product = getCollection(id)

  useEffect(() => {
    document.title = product ? `${product.title} | Holy Decay` : `Product not found | Holy Decay`
    return () => {
      document.title = SITE_TITLE
    }
  }, [product])

  if (!product) return <NotFound what="product" />

  const related = collections.filter((c) => c.category === product.category && c.id !== product.id)

  return (
    <main className="product-page">
      <Link to="/#collections" className="back-link">← Back to Collections</Link>

      <div className="product-layout">
        {/* key: start each product on its first photo */}
        <ProductGallery key={product.id} images={product.images} alt={product.title} />

        <div className="product-info">
          <span className="card-badge">{product.badge}</span>
          <h1 className="product-title">{product.title}</h1>
          <p className="product-subtitle">{product.subtitle}</p>
          <p className="product-price">From {formatPrice(product.priceFrom)}</p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="related" aria-labelledby="related-title">
          <h2 id="related-title" className="related-title">You may also like</h2>
          <div className="grid">
            {related.map((item) => (
              <ProductCard item={item} key={item.id} />
            ))}
          </div>
        </section>
      )}
    </main>
  )
}

export function NotFound({ what = 'page' }: { what?: string }) {
  return (
    <main className="product-page not-found">
      <h1 className="product-title">Sorry, this {what} doesn't exist</h1>
      <Link to="/#collections" className="cta-button primary">Browse Collections</Link>
    </main>
  )
}
