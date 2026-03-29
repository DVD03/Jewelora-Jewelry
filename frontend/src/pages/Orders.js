import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const { token, user } = useContext(AuthContext);

  useEffect(() => {
    if (user) fetchOrders();
    else setLoading(false);
  }, [user]);

  const fetchOrders = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/orders/my', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOrders(res.data);
      setError('');
    } catch (err) {
      setOrders([]);
      setError(err.response?.data?.error || 'Error fetching orders.');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="container flex-center" style={{ minHeight: '60vh', flexDirection: 'column' }}>
        <h2 className="heading-luxury animate-fade-up" style={{ fontSize: '32px', marginBottom: '20px' }}>Your Orders</h2>
        <p className="text-muted animate-fade-up" style={{ animationDelay: '0.1s', marginBottom: '30px' }}>Please sign in to view your order history.</p>
        <Link to="/login" className="btn-gold animate-fade-up" style={{ animationDelay: '0.2s' }}>Sign In</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '60px 5%', maxWidth: '1200px' }}>
      <h2 className="heading-luxury" style={{ fontSize: '36px', letterSpacing: '2px', marginBottom: '40px', textAlign: 'center' }}>Your Orders</h2>

      {error && (
        <div className="glass-panel animate-fade-up" style={{ padding: '16px 20px', borderRadius: '4px', marginBottom: '30px', borderLeft: '4px solid #F87171', color: '#F87171' }}>
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex-center" style={{ minHeight: '300px' }}><div className="spinner"></div></div>
      ) : orders.length === 0 ? (
        <div className="flex-center animate-fade-up" style={{ flexDirection: 'column', padding: '60px 20px', background: 'var(--bg-secondary)', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
          <p className="text-muted" style={{ fontSize: '18px', marginBottom: '24px' }}>You haven't placed any orders yet.</p>
          <Link to="/" className="btn-outline">Discover Collection</Link>
        </div>
      ) : (
        <div className="animate-fade-up" style={{ overflowX: 'auto', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', background: 'var(--bg-secondary)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '700px' }}>
            <thead>
              <tr style={{ background: 'var(--bg-tertiary)', borderBottom: '1px solid var(--border-light)' }}>
                <th style={{ padding: '20px', color: 'var(--text-secondary)', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px' }}>Order ID</th>
                <th style={{ padding: '20px', color: 'var(--text-secondary)', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px' }}>Date</th>
                <th style={{ padding: '20px', color: 'var(--text-secondary)', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px' }}>Status</th>
                <th style={{ padding: '20px', color: 'var(--text-secondary)', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px' }}>Total Amount</th>
                <th style={{ padding: '20px', color: 'var(--text-secondary)', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px' }}>Items</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <tr key={order._id} style={{ borderBottom: '1px solid var(--border-light)', transition: 'background 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'} onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '20px', fontSize: '14px', fontFamily: 'monospace', color: 'var(--text-primary)' }}>{order._id.substring(0, 8).toUpperCase()}...</td>
                  <td style={{ padding: '20px', fontSize: '14px', color: 'var(--text-secondary)' }}>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td style={{ padding: '20px' }}>
                    <span style={{
                      fontSize: '12px', fontWeight: '600', padding: '6px 12px', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '1px',
                      background: order.status === 'completed' || order.status === 'Completed' ? 'rgba(52, 211, 153, 0.1)' : order.status === 'pending' || order.status === 'Pending' ? 'rgba(252, 211, 77, 0.1)' : 'rgba(248, 113, 113, 0.1)',
                      color: order.status === 'completed' || order.status === 'Completed' ? '#34D399' : order.status === 'pending' || order.status === 'Pending' ? '#FCD34D' : '#F87171'
                    }}>
                      {order.status}
                    </span>
                  </td>
                  <td style={{ padding: '20px', fontSize: '15px', fontWeight: '600', color: 'var(--text-primary)' }}>LKR {order.total?.toLocaleString()}</td>
                  <td style={{ padding: '20px', fontSize: '14px', color: 'var(--text-secondary)' }}>{order.products?.length} {order.products?.length === 1 ? 'item' : 'items'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}