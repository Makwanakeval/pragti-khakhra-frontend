import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const PRICE_PER_KG = 200;

const FLAVOUR_IMAGES = {
  Methi: '/images/khakhra1.jpg',
  Masala: '/images/khakhra2.jpg',
  Jeera: '/images/khakhra3.jpg',
  Sada: '/images/khakhra4.jpg',
};

export default function Order() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [flavours, setFlavours] = useState([]);
  const [cart, setCart] = useState({});
  const [loadingPage, setLoadingPage] = useState(true);
  const [form, setForm] = useState({
    customer_name: '', shop_name: '', mobile_number: '', delivery_city: '', delivery_address: ''
  });
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    Promise.all([
      api.get('products/flavours/'),
      api.get('accounts/profile/')
    ]).then(([flavoursRes, profileRes]) => {
      setFlavours(flavoursRes.data);
      const profile = profileRes.data;
      setForm({
        customer_name: profile.username || '',
        shop_name: profile.shop_name || '',
        mobile_number: profile.mobile_number || '',
        delivery_city: profile.city || '',
        delivery_address: profile.address || '',
      });
      setLoadingPage(false);
    }).catch(() => setLoadingPage(false));
  }, [user]);

  const updateQty = (flavourId, delta) => {
    setCart(prev => {
      const current = Number(prev[flavourId] || 0);
      const next = Math.max(0, current + delta);
      return { ...prev, [flavourId]: next };
    });
  };

  const totalKg = Object.values(cart).reduce((sum, qty) => sum + Number(qty || 0), 0);
  const totalAmount = totalKg * PRICE_PER_KG;
  const isViramgam = form.delivery_city.trim().toLowerCase() === 'viramgam';
  const deliveryCharge = isViramgam ? 0 : (totalKg > 0 ? 50 : 0);
  const grandTotal = totalAmount + deliveryCharge;

  const handleFormChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const items = Object.entries(cart)
      .filter(([, qty]) => Number(qty) > 0)
      .map(([flavourId, qty]) => ({
        flavour: Number(flavourId),
        quantity_kg: qty,
        subtotal: Number(qty) * PRICE_PER_KG
      }));

    if (items.length === 0) {
      setMessage('Please select at least one flavour quantity.');
      return;
    }

    try {
      await api.post('orders/create/', {
        ...form,
        items,
        total_amount: grandTotal,
        delivery_charge: deliveryCharge,
      });
      setSuccess(true);
      setMessage('');
      setCart({});
    } catch (err) {
      console.error(err);
      setMessage('Something went wrong. Please try again.');
    }
  };

  if (loadingPage) {
    return <div className="section" style={{ textAlign: 'center' }}><p>Loading your order form...</p></div>;
  }

  if (success) {
    return (
      <div className="section fade-in-section" style={{ textAlign: 'center' }}>
        <div className="success-card">
          <div className="success-icon">✓</div>
          <h2>Order Placed Successfully!</h2>
          <p>We've received your order and will start preparing it fresh.</p>
          {isViramgam && <p className="badge" style={{ marginTop: '12px' }}>Free Home Delivery — Viramgam</p>}
          <button className="btn btn-primary" style={{ marginTop: '24px' }} onClick={() => setSuccess(false)}>
            Place Another Order
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="section fade-in-section">
      <h2 className="section-title">Build Your Order</h2>
      <p className="section-subtitle">Pick your favourite flavours, set the quantity, and we'll take care of the rest.</p>

      {/* Flavour picker with images */}
      <div className="order-flavour-grid">
        {flavours.map((f, i) => (
          <div key={f.id} className="order-flavour-card reveal-pop" style={{ animationDelay: `${i * 0.08}s` }}>
            <div
              className="order-flavour-img"
              style={{ backgroundImage: `url(${FLAVOUR_IMAGES[f.name] || '/images/khakhra1.jpg'})` }}
            />
            <div className="order-flavour-info">
              <h3>{f.name}</h3>
              <p className="flavour-price">₹{f.price_per_kg} / kg</p>
              <div className="qty-stepper">
                <button type="button" onClick={() => updateQty(f.id, -0.5)}>−</button>
                <span>{cart[f.id] || 0} kg</span>
                <button type="button" onClick={() => updateQty(f.id, 0.5)}>+</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Order summary + delivery form */}
      <div className="form-container order-summary-form" style={{ maxWidth: '650px' }}>
        <h3 style={{ marginBottom: '6px' }}>Delivery Details</h3>
        <p style={{ marginBottom: '20px', opacity: 0.6, fontSize: '14px' }}>
          Pulled from your profile — feel free to edit for this order.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Customer Name</label>
              <input name="customer_name" value={form.customer_name} onChange={handleFormChange} required />
            </div>
            <div className="form-group">
              <label>Shop Name (optional)</label>
              <input name="shop_name" value={form.shop_name} onChange={handleFormChange} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Mobile Number</label>
              <input name="mobile_number" value={form.mobile_number} onChange={handleFormChange} required />
            </div>
            <div className="form-group">
              <label>Delivery City</label>
              <input name="delivery_city" value={form.delivery_city} onChange={handleFormChange} required />
            </div>
          </div>

          <div className="form-group">
            <label>Delivery Address</label>
            <textarea name="delivery_address" value={form.delivery_address} onChange={handleFormChange} required></textarea>
          </div>

          {isViramgam && totalKg > 0 && (
            <p className="badge" style={{ marginBottom: '16px' }}>🎉 Free Home Delivery — You're in Viramgam!</p>
          )}

          <div className="order-total-box">
            <div className="order-total-row">
              <span>Total Quantity</span><strong>{totalKg} kg</strong>
            </div>
            <div className="order-total-row">
              <span>Item Total</span><strong>₹{totalAmount}</strong>
            </div>
            <div className="order-total-row">
              <span>Delivery</span><strong>{deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}</strong>
            </div>
            <div className="order-total-row order-grand-total">
              <span>Grand Total</span><strong>₹{grandTotal}</strong>
            </div>
          </div>

          {message && <p style={{ marginBottom: '14px', color: 'var(--terracotta-deep)', fontWeight: 600 }}>{message}</p>}

          <button className="btn btn-primary" style={{ width: '100%' }}>Place Order</button>
        </form>
      </div>
    </div>
  );
}