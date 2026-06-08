import './Header.css'

export default function Header({ cartCount, onCartOpen }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">
          <span className="logo-icon">🍕</span>
          <div>
            <div className="logo-name">La Piazza</div>
            <div className="logo-sub">Pizzeria Italiana</div>
          </div>
        </div>
        <nav className="nav">
          <a href="#menu">Menu</a>
          <a href="#menu">About</a>
          <a href="#menu">Delivery</a>
        </nav>
        <button className="cart-btn" onClick={onCartOpen}>
          <span>🛒</span>
          <span>Cart</span>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
      </div>
    </header>
  )
}
