import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

export default function NavBar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [search, setSearch] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate('/login');
  };

  const handleSearch = (e) => {
    if (e.key === 'Enter' && search.trim()) {
      navigate(`/?search=${encodeURIComponent(search.trim())}`);
      setMobileMenuOpen(false);
    }
  };

  const toggleMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  
  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container flex-between">
        <Link to="/" className="nav-brand">JEWELORA</Link>

        {/* Mobile Toggle Button */}
        <button className="menu-toggle" onClick={toggleMenu}>
          {mobileMenuOpen ? '✕' : '☰'}
        </button>

        {/* Navigation Links */}
        <ul className={`nav-links ${mobileMenuOpen ? 'mobile-active' : ''}`}>
          <li><Link to="/" className={`nav-link ${isActive('/')}`}>Shop</Link></li>
          <li><Link to="/custom-order" className={`nav-link ${isActive('/custom-order')}`}>Bespoke</Link></li>
          <li><Link to="/orders" className={`nav-link ${isActive('/orders')}`}>Orders</Link></li>
          {user && user.role === 'admin' && (
            <li><Link to="/admin" className={`nav-link ${isActive('/admin')}`}>Admin</Link></li>
          )}
        </ul>

        {/* Actions (Search, Login/Logout) */}
        <div className={`nav-actions flex-center ${mobileMenuOpen ? 'mobile-active' : ''}`} style={{ gap: '24px' }}>
          <div className="nav-search">
            <span style={{ color: '#888' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </span>
            <input
              type="text"
              placeholder="Search jewels..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleSearch}
            />
          </div>

          {user ? (
            <div className="flex-center" style={{ gap: '16px' }}>
              <Link to="/profile" className="nav-link" style={{ textTransform: 'none', color: '#ccc' }}>
                {user.username}
              </Link>
              <button onClick={handleLogout} className="btn-outline" style={{ padding: '8px 18px', fontSize: '12px' }}>
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn-gold" style={{ padding: '8px 24px', fontSize: '12px' }}>
              Account
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}