import { useState } from 'react'
import './ProductCard.css'

export default function ProductCard({ product, qty, onAdd }) {
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    onAdd(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 800)
  }

  return (
    <div className={`card ${added ? 'card-added' : ''}`}>
      <div className="card-emoji-wrap">
        <div className="card-emoji">{product.emoji}</div>
        {product.popular && <div className="badge-popular">🔥 Popular</div>}
        {product.tags.includes('premium') && <div className="badge-premium">✨ Premium</div>}
      </div>
      <div className="card-body">
        <div className="card-meta">
          <span className="card-weight">{product.weight}</span>
          {qty > 0 && <span className="card-qty-badge">×{qty}</span>}
        </div>
        <h3 className="card-name">{product.name}</h3>
        <p className="card-desc">{product.description}</p>
        <div className="card-tags">
          {product.tags.slice(0, 2).map(t => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
        <div className="card-footer">
          <div className="card-price">
            ${product.price}
          </div>
          <button className={`add-btn ${added ? 'add-btn-ok' : ''}`} onClick={handleAdd}>
            {added ? '✓' : '+'}
          </button>
        </div>
      </div>
    </div>
  )
}
