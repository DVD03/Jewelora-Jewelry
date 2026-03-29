import React, { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

export default function Register() {
  const [formData, setFormData] = useState({
    username: '', email: '', password: '', nic: '', fullName: '', address: '', phone: ''
  });
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('register');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(''); setSuccess(''); setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/auth/register', formData);
      setSuccess('Registration successful! Enter the OTP sent to your email.');
      setStep('otp');
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.errors?.map(e => e.msg).join(', ') || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleOTPSubmit = async (e) => {
    e.preventDefault();
    if (otp.length !== 6) return setError('Enter valid 6-digit OTP');
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/verify-otp', { otp, email: formData.email });
      login(res.data);
      setSuccess('Verified! Redirecting...');
      setTimeout(() => navigate('/'), 1500);
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (step === 'otp') {
    return (
      <div className="flex-center" style={{ minHeight: '80vh', padding: '20px' }}>
        <div className="glass-panel animate-fade-up" style={{ maxWidth: '420px', width: '100%', padding: '40px', borderRadius: '12px', textAlign: 'center' }}>
          <h2 className="heading-luxury" style={{ color: 'var(--accent-gold)', marginBottom: '20px', fontSize: '28px' }}>Verify Email</h2>
          {error && <div style={{ color: '#F87171', marginBottom: '16px', fontSize: '14px' }}>{error}</div>}
          {success && <div style={{ color: 'var(--accent-gold)', marginBottom: '16px', fontSize: '14px' }}>{success}</div>}
          <form onSubmit={handleOTPSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <input type="text" className="input-premium" value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="6-digit OTP" maxLength="6" required style={{ textAlign: 'center', letterSpacing: '4px', fontSize: '18px' }} />
            <button type="submit" className="btn-gold" disabled={loading}>{loading ? <span className="spinner"></span> : 'Verify Code'}</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-center" style={{ minHeight: '80vh', padding: '40px 20px', margin: '40px 0' }}>
      <div className="glass-panel animate-fade-up" style={{ maxWidth: '600px', width: '100%', padding: '40px', borderRadius: '12px' }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2 className="heading-luxury" style={{ fontSize: '32px', letterSpacing: '2px', marginBottom: '10px' }}>Create Account</h2>
          <p className="text-muted">Join Jewelora to experience premium luxury.</p>
        </div>

        {error && (
          <div style={{ background: 'rgba(248, 113, 113, 0.1)', borderLeft: '4px solid #F87171', color: '#F87171', padding: '12px 16px', borderRadius: '4px', marginBottom: '24px', fontSize: '14px' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '8px', color: 'var(--text-secondary)' }}>FULL NAME</label>
            <input type="text" name="fullName" className="input-premium" value={formData.fullName} onChange={handleChange} placeholder="John Doe" required />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '8px', color: 'var(--text-secondary)' }}>USERNAME</label>
            <input type="text" name="username" className="input-premium" value={formData.username} onChange={handleChange} placeholder="johndoe123" required />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '8px', color: 'var(--text-secondary)' }}>NIC</label>
            <input type="text" name="nic" className="input-premium" value={formData.nic} onChange={handleChange} placeholder="123456789V" required />
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '8px', color: 'var(--text-secondary)' }}>EMAIL ADDRESS</label>
            <input type="email" name="email" className="input-premium" value={formData.email} onChange={handleChange} placeholder="john@example.com" required />
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '8px', color: 'var(--text-secondary)' }}>PASSWORD</label>
            <input type="password" name="password" className="input-premium" value={formData.password} onChange={handleChange} placeholder="••••••••" required />
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '8px' }}>Password must be at least 8 characters with upper, lower, number, and special char.</div>
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '8px', color: 'var(--text-secondary)' }}>ADDRESS</label>
            <input type="text" name="address" className="input-premium" value={formData.address} onChange={handleChange} placeholder="123 Luxury Lane" required />
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '8px', color: 'var(--text-secondary)' }}>PHONE</label>
            <input type="tel" name="phone" className="input-premium" value={formData.phone} onChange={handleChange} placeholder="+1 234 567 890" required />
          </div>

          <div style={{ gridColumn: '1 / -1', marginTop: '10px' }}>
            <button type="submit" className="btn-gold" disabled={loading} style={{ width: '100%', padding: '16px' }}>
              {loading ? <span className="spinner"></span> : 'Create Account'}
            </button>
          </div>
        </form>

        <div style={{ textAlign: 'center', marginTop: '30px', fontSize: '14px', color: 'var(--text-secondary)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--accent-gold)', fontWeight: '500', textDecoration: 'none' }}>Sign in</Link>
        </div>
      </div>
    </div>
  );
}