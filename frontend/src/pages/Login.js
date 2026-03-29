import React, { useState, useEffect, useContext, useRef } from 'react';
import axios from 'axios';
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate, useLocation, Link } from 'react-router-dom';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [needsVerification, setNeedsVerification] = useState(false);
  const [verificationEmail, setVerificationEmail] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const passwordRef = useRef();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('admin') === '1') {
      setUsername('admin');
      setTimeout(() => passwordRef.current && passwordRef.current.focus(), 100);
    }
  }, [location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { username, password });
      login(res.data);
      navigate('/');
    } catch (err) {
      const errMsg = err.response?.data?.error || 'Login failed. Please check your credentials.';
      setError(errMsg);
      if (err.response?.data?.needsVerification) {
        setNeedsVerification(true);
        setVerificationEmail(err.response?.data?.email);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    try {
      await axios.post('http://localhost:5000/api/auth/resend-otp', { email: verificationEmail });
      setError('New OTP sent! Check your email.');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to resend OTP');
    }
  };

  if (needsVerification) {
    return (
      <div className="flex-center" style={{ minHeight: '80vh', padding: '20px' }}>
        <div className="glass-panel animate-fade-up" style={{ maxWidth: '450px', width: '100%', padding: '40px', borderRadius: '12px', textAlign: 'center' }}>
          <h2 className="heading-luxury" style={{ color: 'var(--accent-gold)', marginBottom: '20px', fontSize: '28px' }}>Verification Required</h2>
          <p className="text-muted" style={{ marginBottom: '20px' }}>Please verify your email: {verificationEmail}</p>
          <p className="text-muted" style={{ marginBottom: '30px', color: '#FCD34D' }}>Check your email for the OTP or resend below.</p>
          <button onClick={handleResendOTP} className="btn-gold" style={{ width: '100%', padding: '14px', marginBottom: '20px' }}>
            Resend OTP
          </button>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
            Didn't receive it? <Link to="/register" style={{ color: 'var(--accent-gold)' }}>Register Again</Link>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-center" style={{ minHeight: '80vh', padding: '20px' }}>
      <div className="glass-panel animate-fade-up" style={{ maxWidth: '420px', width: '100%', padding: '40px 30px', borderRadius: '12px' }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2 className="heading-luxury" style={{ fontSize: '32px', letterSpacing: '2px', marginBottom: '10px' }}>Welcome Back</h2>
          <p className="text-muted">Sign in to your Jewelora account</p>
        </div>

        {error && (
          <div style={{ background: 'rgba(248, 113, 113, 0.1)', borderLeft: '4px solid #F87171', color: '#F87171', padding: '12px 16px', borderRadius: '4px', marginBottom: '24px', fontSize: '14px' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '8px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Username</label>
            <input
              type="text"
              className="input-premium"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '8px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Password</label>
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

          <button type="submit" className="btn-gold" disabled={isLoading} style={{ width: '100%', padding: '14px', marginTop: '10px' }}>
            {isLoading ? <span className="spinner" style={{ display: 'inline-block', width: '16px', height: '16px' }}></span> : 'Sign In'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '30px', fontSize: '14px', color: 'var(--text-secondary)' }}>
          Don't have an account? <Link to="/register" style={{ color: 'var(--accent-gold)', fontWeight: '500', textDecoration: 'none' }}>Register here</Link>
        </div>
      </div>
    </div>
  );
}