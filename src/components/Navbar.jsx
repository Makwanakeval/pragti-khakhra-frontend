import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaBars, FaTimes, FaUserCircle } from 'react-icons/fa';

export default function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // Automatically close the mobile menu whenever the page/route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="logo">Pragti Khakhra</div>

      <button className="hamburger-btn" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
      </button>

      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <Link to="/" onClick={closeMenu}>Home</Link>
        <Link to="/flavours" onClick={closeMenu}>Flavours</Link>
        <Link to="/order" onClick={closeMenu}>Order</Link>
        <Link to="/contact" onClick={closeMenu}>Contact Us</Link>
        {user?.is_staff && <Link to="/admin-dashboard" onClick={closeMenu}>Admin Dashboard</Link>}

        {user ? (
          <Link to="/profile" className="profile-icon-link" onClick={closeMenu}>
            <FaUserCircle size={26} />
            <span className="profile-text-mobile">My Profile</span>
          </Link>
        ) : (
          <>
            <Link to="/login" className="btn btn-outline" onClick={closeMenu}>Login</Link>
            <Link to="/signup" className="btn btn-primary" onClick={closeMenu}>Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}