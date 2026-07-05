import HeroCarousel from '../components/HeroCarousel';

export default function Home() {
  return (
    <div>
      <HeroCarousel />

      <div className="section fade-in-section">
        <div className="home-stats">
          <div>
            <div className="home-stat-number">4</div>
            <div className="home-stat-label">Flavours</div>
          </div>
          <div>
            <div className="home-stat-number">₹200</div>
            <div className="home-stat-label">Per KG</div>
          </div>
          <div>
            <div className="home-stat-number">100%</div>
            <div className="home-stat-label">Homemade</div>
          </div>
          <div>
            <div className="home-stat-number">Free</div>
            <div className="home-stat-label">Viramgam Delivery</div>
          </div>
        </div>

        <h2 className="section-title">Why Choose Us?</h2>
        <p className="section-subtitle">
          Three simple reasons families across Viramgam trust Pragti Khakhra every week.
        </p>
        <div className="flavour-grid">
          <div className="flavour-card hover-lift">
            <div className="flavour-card-body">
              <h3>🌿 100% Homemade</h3>
              <p>Made fresh daily with traditional recipes passed down through generations.</p>
            </div>
          </div>
          <div className="flavour-card hover-lift">
            <div className="flavour-card-body">
              <span className="badge" style={{ marginBottom: '10px' }}>Viramgam Only</span>
              <h3>🚚 Free Delivery</h3>
              <p>Enjoy free home delivery within Viramgam city, no minimum order.</p>
            </div>
          </div>
          <div className="flavour-card hover-lift">
            <div className="flavour-card-body">
              <h3>💰 Affordable Pricing</h3>
              <p>Just ₹200 per kg across all flavours — no hidden charges.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="section" style={{ background: 'var(--paper-alt)' }}>
        <div className="home-story-section">
          <img src="/images/khakhra2.jpg" alt="Our khakhra" className="home-story-img" />
          <div className="home-story-text">
            <h2>Our Story</h2>
            <p>
              Pragti Khakhra started as a small home kitchen in Viramgam, driven by one goal:
              bring the authentic, crispy taste of traditional Gujarati khakhra to every family's table.
            </p>
            <p>
              Every batch is rolled, roasted, and packed by hand using fresh ingredients and mineral water —
              no shortcuts, no preservatives, just honest snacking the way it's meant to be.
            </p>
            <a href="/flavours" className="btn btn-primary" style={{ marginTop: '10px' }}>Explore Flavours</a>
          </div>
        </div>
      </div>
    </div>
  );
}