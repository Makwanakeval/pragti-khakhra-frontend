import { useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FaUserCircle, FaPhoneAlt, FaStore, FaMapMarkerAlt, FaHome } from 'react-icons/fa';

export default function UserProfile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    api.get('accounts/profile/').then(res => setProfile(res.data));
    api.get('orders/my-orders/').then(res => setOrders(res.data));
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!profile) return <p style={{ textAlign: 'center', padding: '40px' }}>Loading profile...</p>;

  return (
    <div className="section fade-in-section">
      <div className="profile-hero">
        <div className="profile-avatar"><FaUserCircle size={48} /></div>
        <h2>{profile.username}</h2>
        <p>{profile.shop_name ? profile.shop_name : 'Pragti Khakhra Customer'}</p>
      </div>

      <div className="profile-details-grid">
        <div className="profile-detail-card">
          <FaPhoneAlt className="profile-detail-icon" />
          <div>
            <span className="profile-detail-label">Mobile</span>
            <p>{profile.mobile_number}</p>
          </div>
        </div>
        <div className="profile-detail-card">
          <FaStore className="profile-detail-icon" />
          <div>
            <span className="profile-detail-label">Shop Name</span>
            <p>{profile.shop_name || '—'}</p>
          </div>
        </div>
        <div className="profile-detail-card">
          <FaMapMarkerAlt className="profile-detail-icon" />
          <div>
            <span className="profile-detail-label">City</span>
            <p>{profile.city || '—'}</p>
          </div>
        </div>
        <div className="profile-detail-card">
          <FaHome className="profile-detail-icon" />
          <div>
            <span className="profile-detail-label">Address</span>
            <p>{profile.address || '—'}</p>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center' }}>
        <button className="btn btn-outline" onClick={handleLogout}>Logout</button>
      </div>

      <h3 className="section-title" style={{ fontSize: '26px', marginTop: '60px' }}>My Orders</h3>
      <p className="section-subtitle">A quick look at everything you've ordered so far.</p>

      <div className="orders-list">
        {orders.length === 0 && (
          <div className="empty-state">
            <p>You haven't placed any orders yet.</p>
            <a href="/order" className="btn btn-primary" style={{ marginTop: '14px' }}>Order Now</a>
          </div>
        )}
        {orders.map((o, i) => (
          <div key={o.id} className="order-history-card reveal-pop" style={{ animationDelay: `${i * 0.08}s` }}>
            <div className="order-history-top">
              <span className={`badge status-${o.status}`}>{o.status}</span>
              <span className="order-history-date">{new Date(o.created_at).toLocaleDateString()}</span>
            </div>
            <div className="order-history-items">
              {o.items.map((it, idx) => (
                <span key={idx} className="order-history-item-tag">{it.flavour_name} · {it.quantity_kg}kg</span>
              ))}
            </div>
            <div className="order-history-bottom">
              <span>Delivered to: <strong>{o.delivery_city}</strong> {o.is_free_delivery && '🎉 Free'}</span>
              <span className="order-history-amount">₹{o.total_amount}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}