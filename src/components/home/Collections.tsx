import { useState } from 'react'
import { categoryTabs, collections, type Category } from '../../data/collections'
import { ProductCard } from '../product/ProductCard'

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
          <ProductCard item={item} key={`${category}-${item.id}`} />
        ))}
      </div>
    </section>
  )
}
