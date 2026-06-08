import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-noise" />
      <div className="hero-content">
        <div className="hero-label">Authentic Italian cuisine</div>
        <h1 className="hero-title">
          Pizza made with <em>passion</em><br />and a crispy crust
        </h1>
        <p className="hero-desc">
          Wood-fired oven, sourdough dough and the finest Italian ingredients.<br />
          Made with love, delivered in 30 minutes.
        </p>
        <div className="hero-actions">
          <a href="#menu" className="btn-primary">View Menu</a>
          <div className="hero-stats">
            <div className="stat"><strong>4.9</strong><span>★ rating</span></div>
            <div className="stat-div" />
            <div className="stat"><strong>20+</strong><span>items</span></div>
            <div className="stat-div" />
            <div className="stat"><strong>30</strong><span>minutes</span></div>
          </div>
        </div>
      </div>
      <div className="hero-decor">🍕</div>
    </section>
  )
}
