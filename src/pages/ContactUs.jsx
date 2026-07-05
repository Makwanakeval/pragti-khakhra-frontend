import { useState } from 'react';
import { FaHome, FaSeedling, FaHeart, FaFire, FaBroom, FaLeaf, FaMapMarkedAlt, FaBoxOpen, FaUsers } from 'react-icons/fa';

const reasons = [
  { icon: <FaHome />, title: 'Homemade Goodness', text: 'Prepared with love using traditional homemade recipes.' },
  { icon: <FaSeedling />, title: 'Premium Ingredients', text: 'Only fresh, high-quality ingredients are used.' },
  { icon: <FaHeart />, title: 'No Preservatives', text: 'Made without harmful preservatives or artificial colors.' },
  { icon: <FaFire />, title: 'Perfectly Roasted', text: 'Thin, crispy, and evenly roasted for the perfect crunch.' },
  { icon: <FaBroom />, title: 'Hygienic Preparation', text: 'Prepared and packed in a clean and hygienic environment.' },
  { icon: <FaLeaf />, title: 'Healthy & Light', text: 'A nutritious snack perfect for breakfast, tea time, or travel.' },
  { icon: <FaMapMarkedAlt />, title: 'Authentic Gujarati Taste', text: 'Enjoy the traditional taste of Gujarat in every bite.' },
  { icon: <FaBoxOpen />, title: 'Freshly Packed', text: 'Every pack is sealed to maintain freshness and crispiness.' },
  { icon: <FaUsers />, title: 'Loved by Families', text: 'Trusted by families for quality, taste, and consistency.' },
];

const process = [
  { step: '01', title: 'Mix', text: 'Fresh flour, spices, and mineral water are combined in the right proportion.' },
  { step: '02', title: 'Roll', text: 'Each dough ball is hand-rolled into thin, even rounds.' },
  { step: '03', title: 'Roast', text: 'Slow-roasted on an open flame for that signature crisp texture.' },
  { step: '04', title: 'Pack', text: 'Sealed fresh and hot, straight to your doorstep.' },
];

const reviews = [
  { name: 'Rina Patel', city: 'Viramgam', text: 'The Methi Khakhra tastes exactly like my grandmother used to make. Fresh and crispy every time.' },
  { name: 'Ashok Shah', city: 'Ahmedabad', text: 'Ordered in bulk for a family function — everyone asked where I got it from!' },
  { name: 'Meera Joshi', city: 'Viramgam', text: 'Free delivery and the khakhra arrives perfectly packed. My go-to tea-time snack now.' },
];

const faqs = [
  { q: 'How long does the khakhra stay fresh?', a: 'When stored in an airtight container, our khakhra stays fresh and crispy for up to 3-4 weeks.' },
  { q: 'Do you deliver outside Viramgam?', a: 'Yes, we deliver across the region. Delivery is free only within Viramgam city; other areas may have a small delivery charge.' },
  { q: 'Can I place a bulk or wholesale order?', a: 'Absolutely — contact us using the form below or call us directly, and we\'ll work out a custom bulk order for you.' },
  { q: 'Are there any preservatives added?', a: 'No, our khakhra is made fresh with no artificial preservatives or colors.' },
];

export default function ContactUs() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="fade-in-section">

      {/* ===== WHY CHOOSE US ===== */}
      <div className="section">
        <h2 className="section-title">🏡 Why Choose Pragti Khakhra?</h2>
        <p className="section-subtitle">Nine reasons families across Viramgam keep coming back.</p>
        <div className="why-grid">
          {reasons.map((r, i) => (
            <div key={i} className="why-card reveal-pop" style={{ animationDelay: `${i * 0.06}s` }}>
              <div className="why-icon">{r.icon}</div>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ===== OUR PROCESS ===== */}
      <div className="section" style={{ background: 'var(--paper-alt)' }}>
        <h2 className="section-title">🥣 Our Traditional Process</h2>
        <p className="section-subtitle">From dough to doorstep — the same way it's always been done.</p>
        <div className="process-row">
          {process.map((p, i) => (
            <div key={i} className="process-step">
              <div className="process-number">{p.step}</div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              {i < process.length - 1 && <div className="process-arrow">→</div>}
            </div>
          ))}
        </div>
      </div>

      {/* ===== CUSTOMER REVIEWS ===== */}
      <div className="section">
        <h2 className="section-title">⭐ Customer Reviews</h2>
        <p className="section-subtitle">What our customers are saying.</p>
        <div className="review-grid">
          {reviews.map((r, i) => (
            <div key={i} className="review-card reveal-pop" style={{ animationDelay: `${i * 0.08}s` }}>
              <div className="review-stars">★★★★★</div>
              <p className="review-text">"{r.text}"</p>
              <div className="review-author">— {r.name}, {r.city}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== FAQ ===== */}
      <div className="section" style={{ background: 'var(--paper-alt)' }}>
        <h2 className="section-title">❓ Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <div key={i} className={`faq-item ${openFaq === i ? 'open' : ''}`} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
              <div className="faq-question">
                <span>{f.q}</span>
                <span className="faq-toggle">{openFaq === i ? '−' : '+'}</span>
              </div>
              {openFaq === i && <p className="faq-answer">{f.a}</p>}
            </div>
          ))}
        </div>
      </div>

      {/* ===== CONTACT FORM ===== */}
      <div className="section">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">Have a question, bulk order, or feedback? Send us a message.</p>
        <div className="form-container" style={{ maxWidth: '520px' }}>
          <p><strong>📍 Address:</strong> Chamunda Mata Mandir Near, Dalwadi Fali, Viramgam, Gujarat, India</p>
          <p><strong>📞 Phone:</strong> +91 8200455307</p>
          <p><strong>✉️ Email:</strong> kevalm2005@gmail.com</p>
          <p><strong>🕒 Hours:</strong> 9:00 AM – 8:00 PM (Mon–Sat)</p>

          <hr style={{ margin: '20px 0' }} />

          <form onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label>Your Name</label>
              <input required />
            </div>
            <div className="form-group">
              <label>Your Message</label>
              <textarea required></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}