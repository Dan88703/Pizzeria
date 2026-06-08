import './Cart.css'

export default function Cart({ open, onClose, items, onRemove, onUpdateQty, total }) {
  return (
    <>
      <div className={`cart-overlay ${open ? 'open' : ''}`} onClick={onClose} />
      <aside className={`cart-drawer ${open ? 'open' : ''}`}>
        <div className="cart-top">
          <h2 className="cart-title">🛒 Your Cart</h2>
          <button className="cart-close" onClick={onClose}>✕</button>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <span>🍕</span>
            <p>Your cart is empty</p>
            <small>Add something delicious!</small>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map(item => (
                <div className="cart-item" key={item.id}>
                  <div className="ci-emoji">{item.emoji}</div>
                  <div className="ci-info">
                    <div className="ci-name">{item.name}</div>
                    <div className="ci-price">${item.price}</div>
                  </div>
                  <div className="ci-controls">
                    <button className="ci-btn" onClick={() => onUpdateQty(item.id, -1)}>−</button>
                    <span className="ci-qty">{item.qty}</span>
                    <button className="ci-btn" onClick={() => onUpdateQty(item.id, 1)}>+</button>
                  </div>
                  <button className="ci-remove" onClick={() => onRemove(item.id)}>✕</button>
                </div>
              ))}
            </div>
            <div className="cart-footer">
              <div className="cart-total-row">
                <span>Total</span>
                <span className="cart-total-val">${total.toFixed(2)}</span>
              </div>
              <button className="checkout-btn">Place Order</button>
              <p className="cart-note">🚀 Free delivery on orders over $30</p>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
