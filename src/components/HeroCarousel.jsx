import { useState, useEffect } from 'react';

const slides = [
  { image: '/images/khakhra1.jpg', eyebrow: 'Since Day One', title: 'Fresh & Crispy Khakhra', subtitle: 'Made with pure ingredients, every single day' },
  { image: '/images/khakhra2.jpg', eyebrow: 'Our Flavours', title: 'Methi · Masala · Jeera · Sada', subtitle: 'Traditional Gujarati flavours you will love' },
  { image: '/images/khakhra3.jpg', eyebrow: 'Honest Pricing', title: 'Only ₹200 per KG', subtitle: 'No hidden charges, ever' },
  { image: '/images/khakhra4.jpg', eyebrow: 'Viramgam Special', title: 'Free Home Delivery', subtitle: 'Order today, enjoy it fresh at your doorstep' },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="carousel">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`carousel-slide ${index === current ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="carousel-overlay">
            <span className="carousel-eyebrow">{slide.eyebrow}</span>
            <h1 className="carousel-title">{slide.title}</h1>
            <p className="carousel-subtitle">{slide.subtitle}</p>
            <a href="/flavours" className="btn btn-carousel">Order Now</a>
          </div>
        </div>
      ))}
      <div className="carousel-dots">
        {slides.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === current ? 'active' : ''}`}
            onClick={() => setCurrent(index)}
          ></span>
        ))}
      </div>
    </div>
  );
}