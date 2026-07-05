import { useEffect, useState } from 'react';
import api from '../../api/axios';

export default function ProductionTracker() {
  const [flavours, setFlavours] = useState([]);
  const [selectedFlavour, setSelectedFlavour] = useState('');
  const [qty, setQty] = useState('');
  const [todayEntries, setTodayEntries] = useState([]);
  const [summary, setSummary] = useState([]);

  const todayStr = new Date().toISOString().split('T')[0];

  useEffect(() => {
    api.get('products/flavours/').then(res => {
      setFlavours(res.data);
      if (res.data.length) setSelectedFlavour(res.data[0].id);
    });
    fetchToday();
    fetchSummary();
  }, []);

  const fetchToday = () => {
    api.get('orders/production/', { params: { date: todayStr } })
      .then(res => setTodayEntries(res.data));
  };

  const fetchSummary = () => {
    api.get('orders/production/today-summary/').then(res => setSummary(res.data));
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!qty || Number(qty) <= 0) return;
    await api.post('orders/production/', { flavour: selectedFlavour, quantity_kg: qty });
    setQty('');
    fetchToday();
    fetchSummary();
  };

  return (
    <div className="section">
      <h2 className="section-title">Today's Khakhra Production</h2>

      <div className="form-container" style={{ maxWidth: '500px' }}>
        <form onSubmit={handleAdd} style={{ display: 'flex', gap: '10px', alignItems: 'flex-end' }}>
          <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
            <label>Flavour</label>
            <select value={selectedFlavour} onChange={e => setSelectedFlavour(e.target.value)}>
              {flavours.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
            </select>
          </div>
          <div className="form-group" style={{ width: '120px', marginBottom: 0 }}>
            <label>Qty (kg)</label>
            <input type="number" min="0" step="0.5" value={qty} onChange={e => setQty(e.target.value)} />
          </div>
          <button className="btn btn-primary">Add</button>
        </form>
      </div>

      <h3 style={{ textAlign: 'center', margin: '30px 0 15px' }}>Today's Total by Flavour</h3>
      <div className="flavour-grid" style={{ maxWidth: '700px', margin: '0 auto 30px' }}>
        {summary.map((s, i) => (
          <div key={i} className="flavour-card">
            <div className="flavour-card-body">
              <h3>{s.flavour__name}</h3>
              <p className="flavour-price">{s.total_kg} kg made today</p>
            </div>
          </div>
        ))}
        {summary.length === 0 && <p style={{ textAlign: 'center' }}>No production logged yet today.</p>}
      </div>

      <h3 style={{ textAlign: 'center', marginBottom: '15px' }}>Entry Log (Today)</h3>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        {todayEntries.map(e => (
          <div key={e.id} className="flavour-card" style={{ padding: '12px 18px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between' }}>
            <span>{e.flavour_name} — {e.quantity_kg} kg</span>
            <span style={{ color: 'var(--text-light)' }}>by {e.made_by_name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}