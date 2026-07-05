import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Flavours() {
  const [flavours, setFlavours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadedImages, setLoadedImages] = useState({});

  useEffect(() => {
  api.get('products/flavours/')
    .then(res => {
      setFlavours(res.data);
      // Preload each image in the background so they're cached before rendering
      res.data.forEach(f => {
        if (f.image) {
          const img = new Image();
          img.src = f.image;
        }
      });
      setLoading(false);
    })
    .catch(() => setLoading(false));
}, []);

  const markLoaded = (id) => setLoadedImages(prev => ({ ...prev, [id]: true }));

  if (loading) {
    return (
      <div className="section">
        <h2 className="section-title">Our Khakhra Flavours</h2>
        <div className="flavour-grid">
          {[1, 2, 3, 4].map(n => (
            <div key={n} className="flavour-card">
              <div className="img-skeleton" style={{ height: '190px' }}></div>
              <div className="flavour-card-body">
                <div className="img-skeleton" style={{ height: '20px', width: '60%', margin: '0 auto 10px', borderRadius: '4px' }}></div>
                <div className="img-skeleton" style={{ height: '16px', width: '40%', margin: '0 auto', borderRadius: '4px' }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="section fade-in-section">
      <h2 className="section-title">Our Khakhra Flavours</h2>
      <p className="section-subtitle">Four traditional flavours, made fresh daily, always ₹200 per kg.</p>
      <div className="flavour-grid">
        {flavours.map((f, i) => (
          <div key={f.id} className="flavour-card hover-lift reveal-pop" style={{ animationDelay: `${i * 0.08}s` }}>
            <div style={{ position: 'relative', height: '190px' }}>
              {!loadedImages[f.id] && (
                <div className="img-skeleton" style={{ position: 'absolute', inset: 0 }}></div>
              )}
              <img
                src={f.image || 'https://via.placeholder.com/300x190?text=Khakhra'}
                alt={f.name}
                loading="lazy"
                onLoad={() => markLoaded(f.id)}
                style={{
                  opacity: loadedImages[f.id] ? 1 : 0,
                  transition: 'opacity 0.4s ease',
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
            </div>
            <div className="flavour-card-body">
              <h3>{f.name} Khakhra</h3>
              <p className="flavour-price">₹{f.price_per_kg} / kg</p>
              <a href="/order" className="btn btn-primary">Order Now</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}