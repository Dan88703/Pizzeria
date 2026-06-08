import ProductCard from './ProductCard'
import './Menu.css'

const CATEGORIES = [
  { id: 'all', label: 'Full Menu', icon: '🍽️' },
  { id: 'pizza', label: 'Pizza', icon: '🍕' },
  { id: 'salad', label: 'Salads', icon: '🥗' },
  { id: 'snack', label: 'Snacks', icon: '🥖' },
  { id: 'dessert', label: 'Desserts', icon: '🍮' },
  { id: 'drink', label: 'Drinks', icon: '🥤' },
]

export default function Menu({ products, category, setCategory, search, setSearch, onAdd, cart }) {
  const getQty = (id) => cart.find(i => i.id === id)?.qty || 0

  return (
    <section className="menu" id="menu">
      <div className="menu-inner">
        <div className="menu-header">
          <div className="section-label">Our Menu</div>
          <h2 className="section-title">Choose your dish</h2>
        </div>

        <div className="controls">
          <div className="cats">
            {CATEGORIES.map(c => (
              <button
                key={c.id}
                className={`cat-btn ${category === c.id ? 'active' : ''}`}
                onClick={() => setCategory(c.id)}
              >
                <span>{c.icon}</span> {c.label}
              </button>
            ))}
          </div>
          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input
              className="search"
              placeholder="Search dishes..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button className="search-clear" onClick={() => setSearch('')}>✕</button>
            )}
          </div>
        </div>

        {products.length === 0 ? (
          <div className="empty">
            <span>🍽️</span>
            <p>Nothing found</p>
            <small>Try changing the filters or search query</small>
          </div>
        ) : (
          <div className="grid">
            {products.map(p => (
              <ProductCard key={p.id} product={p} qty={getQty(p.id)} onAdd={onAdd} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
