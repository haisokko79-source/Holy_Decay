import { useState } from 'react'
import { categoryTabs, collections, formatPrice, type Category } from '../../data/collections'

export function Collections() {
  const [category, setCategory] = useState<'all' | Category>('all')
  const visible = collections.filter((c) => category === 'all' || c.category === category)

  return (
    <section className="collections" id="collections">
      <div className="section-header">
        <h2 className="section-title">Latest Collections</h2>
        <p className="section-subtitle">Discover our curated selection</p>
      </div>

      <div className="category-tabs">
        {categoryTabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`tab-btn${category === tab.key ? ' active' : ''}`}
            onClick={() => setCategory(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid" id="collectionsGrid">
        {visible.map((item) => (
          <div className="collection-card" key={`${category}-${item.id}`}>
            <div className="collection-thumbnail">
              <img src={`/images/${item.image}`} alt={item.alt} loading="lazy" decoding="async" />
            </div>
            <div className="card-content">
              <span className="card-badge">{item.badge}</span>
              <h3 className="card-title">{item.title}</h3>
              <p className="card-subtitle">{item.subtitle}</p>
              <p className="card-price">From {formatPrice(item.priceFrom)}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
