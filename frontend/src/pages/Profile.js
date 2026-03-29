import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../contexts/AuthContext';

export default function Profile() {
  const { user, token } = useContext(AuthContext);
  const [profile, setProfile] = useState({ fullName: '', address: '', phone: '', avatar: '' });
  const [orders, setOrders] = useState([]);
  const [customOrders, setCustomOrders] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setProfile(user.profile || {});
      fetchOrders();
      fetchCustomOrders();
    }
  }, [user]);

  const fetchOrders = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/orders/my', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchCustomOrders = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/custom-orders/my', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCustomOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.put('http://localhost:5000/api/profile', profile, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage('Profile updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setError(err.response?.data?.error || 'Error updating profile');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="container flex-center" style={{ minHeight: '60vh' }}>
        <p className="text-muted">Please log in to view your profile.</p>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '60px 5%', maxWidth: '1000px' }}>
      <h2 className="heading-luxury animate-fade-up" style={{ fontSize: '32px', marginBottom: '40px', textAlign: 'center' }}>Your Profile</h2>

      {message && (
        <div className="glass-panel animate-fade-up" style={{ padding: '16px 20px', borderRadius: '4px', marginBottom: '24px', borderLeft: '4px solid var(--accent-gold)' }}>
          {message}
        </div>
      )}
      {error && (
        <div className="glass-panel animate-fade-up" style={{ padding: '16px 20px', borderRadius: '4px', marginBottom: '24px', borderLeft: '4px solid #F87171', color: '#F87171' }}>
          {error}
        </div>
      )}

      <div className="glass-panel animate-fade-up" style={{ padding: '40px', borderRadius: '12px', marginBottom: '40px', animationDelay: '0.1s' }}>
        <h3 className="heading-luxury" style={{ fontSize: '24px', marginBottom: '24px', color: 'var(--accent-gold)' }}>Personal Details</h3>
        <form onSubmit={handleProfileUpdate} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '8px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Full Name</label>
            <input type="text" className="input-premium" value={profile.fullName || ''} onChange={e => setProfile({ ...profile, fullName: e.target.value })} placeholder="Your full name" />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '8px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Phone Number</label>
            <input type="text" className="input-premium" value={profile.phone || ''} onChange={e => setProfile({ ...profile, phone: e.target.value })} placeholder="Your phone number" />
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '8px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Address</label>
            <textarea className="input-premium" value={profile.address || ''} onChange={e => setProfile({ ...profile, address: e.target.value })} placeholder="Your shipping address" rows="3" style={{ resize: 'vertical' }}></textarea>
          </div>
          <div style={{ gridColumn: '1 / -1', marginTop: '10px' }}>
            <button type="submit" className="btn-gold" disabled={loading}>
              {loading ? <span className="spinner"></span> : 'Update Profile'}
            </button>
          </div>
        </form>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
        {/* Order History */}
        <div className="glass-panel animate-fade-up" style={{ padding: '30px', borderRadius: '12px', animationDelay: '0.2s' }}>
          <h3 className="heading-luxury" style={{ fontSize: '20px', marginBottom: '24px', color: 'var(--text-primary)' }}>Order History</h3>
          {orders.length === 0 ? (
            <p className="text-muted">You have no standard orders.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {orders.map((o) => (
                <div key={o._id} style={{ background: 'var(--bg-tertiary)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
                  <div className="flex-between" style={{ marginBottom: '8px' }}>
                    <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Order #{o._id.substring(0, 8)}</span>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: o.status === 'Completed' ? '#34D399' : 'var(--accent-gold)' }}>{o.status}</span>
                  </div>
                  <div style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>LKR {o.totalAmount?.toLocaleString()}</div>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{o.products?.length} items • {new Date(o.createdAt).toLocaleDateString()}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Custom Orders */}
        <div className="glass-panel animate-fade-up" style={{ padding: '30px', borderRadius: '12px', animationDelay: '0.3s' }}>
          <h3 className="heading-luxury" style={{ fontSize: '20px', marginBottom: '24px', color: 'var(--text-primary)' }}>Bespoke Requests</h3>
          {customOrders.length === 0 ? (
            <p className="text-muted">You have no bespoke requests.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {customOrders.map((co) => (
                <div key={co._id} style={{ background: 'var(--bg-tertiary)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
                  <div className="flex-between" style={{ marginBottom: '8px' }}>
                    <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Ref #{co._id.substring(0, 8)}</span>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: co.status === 'Completed' ? '#34D399' : 'var(--accent-gold)' }}>{co.status}</span>
                  </div>
                  <div style={{ fontSize: '14px', marginBottom: '8px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{co.designDescription}</div>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Budget: LKR {co.estimatedBudget?.toLocaleString()} • {new Date(co.createdAt).toLocaleDateString()}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}