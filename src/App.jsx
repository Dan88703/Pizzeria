import { useState, useMemo } from 'react'
import products from './data/products.json'
import Header from './components/Header'
import Hero from './components/Hero'
import Menu from './components/Menu'
import Cart from './components/Cart'
import './App.css'

export default function App() {
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [category, setCategory] = useState('all')
  const [search, setSearch] = useState('')

  const cartCount = cart.reduce((s, i) => s + i.qty, 0)
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0)

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id)
      if (exists) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { ...product, qty: 1 }]
    })
  }

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id))
  const updateQty = (id, delta) => setCart(prev =>
    prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i)
  )

  const filtered = useMemo(() => products.filter(p => {
    const matchCat = category === 'all' || p.category === category
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  }), [category, search])

  return (
    <div className="app">
      <Header cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />
      <Hero />
      <Menu
        products={filtered}
        category={category}
        setCategory={setCategory}
        search={search}
        setSearch={setSearch}
        onAdd={addToCart}
        cart={cart}
      />
      <Cart
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onRemove={removeFromCart}
        onUpdateQty={updateQty}
        total={cartTotal}
      />
    </div>
  )
}
