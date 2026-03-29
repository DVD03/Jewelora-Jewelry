import React, { useState, useEffect, useContext, useRef } from 'react';
import axios from 'axios';
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin() {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const passwordRef = useRef();

  useEffect(() => {
    passwordRef.current && passwordRef.current.focus();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/admin-login', { username, password });
      login(res.data);
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.error || 'Admin login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-center" style={{ minHeight: '80vh', padding: '20px' }}>
      <div className="glass-panel animate-fade-up" style={{ maxWidth: '420px', width: '100%', padding: '40px', borderRadius: '12px' }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{ fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--accent-gold)' }}>Jewelora</div>
          <h2 className="heading-luxury" style={{ fontSize: '28px', letterSpacing: '2px', marginTop: '10px' }}>Admin Portal</h2>
        </div>

        {error && (
          <div style={{ background: 'rgba(248, 113, 113, 0.1)', borderLeft: '4px solid #F87171', color: '#F87171', padding: '12px 16px', borderRadius: '4px', marginBottom: '24px', fontSize: '14px' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '8px', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Username</label>
            <input
              type="text"
              className="input-premium"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '8px', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Password</label>
            <input
              type="password"
              className="input-premium"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              ref={passwordRef}
              required
            />
          </div>

          <button type="submit" className="btn-gold" disabled={loading} style={{ width: '100%', padding: '14px', marginTop: '10px' }}>
            {loading ? <span className="spinner"></span> : 'Authenticate'}
          </button>
        </form>
      </div>
    </div>
  );
}