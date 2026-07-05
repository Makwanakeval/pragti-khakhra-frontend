import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: '', password: '', mobile_number: '', shop_name: '', city: '', address: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signup(form);
      navigate('/');
    } catch (err) {
      setError('Signup failed. Try a different username.');
    }
  };

  return (
    <div className="form-container">
      <h2>Create Your Account</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Username</label>
          <input name="username" onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" name="password" onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Mobile Number</label>
          <input name="mobile_number" onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Shop Name (optional)</label>
          <input name="shop_name" onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>City</label>
          <input name="city" onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Address</label>
          <textarea name="address" onChange={handleChange}></textarea>
        </div>
        <button className="btn btn-primary" style={{ width: '100%' }}>Sign Up</button>
      </form>
      <p className="form-footer">Already have an account? <a href="/login">Login</a></p>
    </div>
  );
}