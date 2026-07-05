import { useEffect, useState } from 'react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [dateFilter, setDateFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && !user.is_staff) {
      navigate('/');
    }
  }, [user]);

  const fetchOrders = () => {
    setLoading(true);
    const params = {};
    if (dateFilter) params['created_at__date'] = dateFilter;
    if (statusFilter) params['status'] = statusFilter;

    api.get('orders/admin/list/', { params })
      .then(res => {
        setOrders(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchOrders();
  }, [dateFilter, statusFilter]);

  const updateStatus = async (orderId, newStatus) => {
    await api.patch(`orders/admin/update/${orderId}/`, { status: newStatus });
    fetchOrders();
  };

  return (
    <div className="section">
      <h2 className="section-title">Admin Dashboard — All Orders</h2>
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <a href="/production-tracker" className="btn btn-primary">Go to Production Tracker</a>
      </div>

      <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '25px', flexWrap: 'wrap' }}>
        <div>
          <label style={{ fontWeight: 600, marginRight: '8px' }}>Filter by Date:</label>
          <input type="date" value={dateFilter} onChange={e => setDateFilter(e.target.value)} />
        </div>
        <div>
          <label style={{ fontWeight: 600, marginRight: '8px' }}>Filter by Status:</label>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option value="">All</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
        <button className="btn btn-outline" onClick={() => { setDateFilter(''); setStatusFilter(''); }}>
          Clear Filters
        </button>
      </div>

      {loading ? (
        <p style={{ textAlign: 'center' }}>Loading orders...</p>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white', borderRadius: '10px', overflow: 'hidden' }}>
            <thead style={{ background: 'var(--primary)', color: 'white' }}>
              <tr>
                <th style={thStyle}>Order ID</th>
                <th style={thStyle}>Customer Name</th>
                <th style={thStyle}>Shop Name</th>
                <th style={thStyle}>Mobile Number</th>
                <th style={thStyle}>City</th>
                <th style={thStyle}>Items</th>
                <th style={thStyle}>Amount</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={tdStyle}>#{o.id}</td>
                  <td style={tdStyle}>{o.customer_name}</td>
                  <td style={tdStyle}>{o.shop_name || '—'}</td>
                  <td style={tdStyle}>{o.mobile_number}</td>
                  <td style={tdStyle}>{o.delivery_city} {o.is_free_delivery && '🎉'}</td>
                  <td style={tdStyle}>
                    {o.items.map(i => `${i.flavour_name} (${i.quantity_kg}kg)`).join(', ')}
                  </td>
                  <td style={tdStyle}>₹{o.total_amount}</td>
                  <td style={tdStyle}>
                    <select value={o.status} onChange={e => updateStatus(o.id, e.target.value)}>
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td style={tdStyle}>{new Date(o.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr><td colSpan="9" style={{ textAlign: 'center', padding: '20px' }}>No orders found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const thStyle = { padding: '12px', textAlign: 'left', fontSize: '14px' };
const tdStyle = { padding: '12px', fontSize: '14px' };