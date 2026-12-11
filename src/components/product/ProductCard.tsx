import { Link } from 'react-router-dom'
import { formatPrice, imageUrl, type Collection } from '../../data/collections'

export function ProductCard({ item }: { item: Collection }) {
  return (
    <Link to={`/product/${item.id}`} className="collection-card">
      <div className="collection-thumbnail">
        <img src={imageUrl(item.images[0])} alt={item.alt} loading="lazy" decoding="async" />
      </div>
      <div className="card-content">
        <span className="card-badge">{item.badge}</span>
        <h3 className="card-title">{item.title}</h3>
        <p className="card-subtitle">{item.subtitle}</p>
        <p className="card-price">From {formatPrice(item.priceFrom)}</p>
      </div>
    </Link>
  )
}
