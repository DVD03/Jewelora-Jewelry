import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../contexts/AuthContext';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');
  const { token } = useContext(AuthContext);

  useEffect(() => {
    fetchOrders();
  }, []);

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
    }
  };

  return (
    <div 
      style={{ 
        maxWidth: 1200, 
        margin: '40px auto', 
        padding: 20, 
        fontFamily: "'Poppins', sans-serif", 
        background: 'linear-gradient(135deg, #0F172A, #1E293B, #334155)', 
        minHeight: '100vh', 
        color: '#F1F5F9',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: '3px',
              height: '3px',
              background: '#FCD34D',
              borderRadius: '50%',
              opacity: 0.6,
              animation: `float ${2.5 + i}s ease-in-out infinite`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
      </div>
      <h2 style={{ color: '#FCD34D', marginBottom: 30, textAlign: 'center', fontSize: '2.5rem', textShadow: '0 0 15px rgba(252,211,77,0.5)', animation: 'glow 2s infinite alternate' }}>Your Orders</h2>
      {error && (
        <p style={{ color: '#F87171', marginBottom: 20, textAlign: 'center', padding: '12px 20px', background: 'rgba(248,113,113,0.1)', borderRadius: 12, border: '1px solid rgba(248,113,113,0.3)' }}>
          {error}
        </p>
      )}
      {orders.length === 0 ? (
        <p style={{ color: '#E5E7EB', textAlign: 'center', fontSize: '1.5rem', animation: 'fadeIn 0.5s ease-out' }}>No orders yet. Start shopping!</p>
      ) : (
        <div style={{ overflowX: 'auto', borderRadius: 16, boxShadow: '0 8px 25px rgba(0,0,0,0.4)' }}>
          <table 
            style={{ 
              width: '100%', 
              borderCollapse: 'collapse', 
              background: 'rgba(255,255,255,0.95)', 
              color: '#1E293B',
              borderRadius: 16,
              overflow: 'hidden',
            }}
          >
            <thead>
              <tr style={{ background: 'linear-gradient(90deg, #8B5CF6, #EC4899)' }}>
                <th style={{ padding: 15, textAlign: 'left', color: '#F1F5F9' }}>Order ID</th>
                <th style={{ padding: 15, textAlign: 'left', color: '#F1F5F9' }}>Date</th>
                <th style={{ padding: 15, textAlign: 'left', color: '#F1F5F9' }}>Status</th>
                <th style={{ padding: 15, textAlign: 'left', color: '#F1F5F9' }}>Total</th>
                <th style={{ padding: 15, textAlign: 'left', color: '#F1F5F9' }}>Products</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <tr 
                  key={order._id} 
                  style={{ 
                    borderBottom: '1px solid rgba(139,92,246,0.2)',
                    transition: 'background 0.3s ease',
                    opacity: 0,
                    animation: `slideUp 0.8s ease-out forwards`,
                    animationDelay: `${0.5 + index * 0.1}s`,
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(252,211,77,0.1)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <td style={{ padding: 15, fontSize: '14px' }}>{order._id.substring(0,8)}...</td>
                  <td style={{ padding: 15, fontSize: '14px' }}>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td style={{ padding: 15, fontSize: '14px' }}>
                    <span style={{ 
                      color: order.status === 'completed' ? '#FCD34D' : order.status === 'pending' ? '#FBBF24' : '#F87171',
                      fontWeight: '600',
                      padding: '4px 8px',
                      borderRadius: 8,
                      background: order.status === 'completed' ? 'rgba(252,211,77,0.2)' : order.status === 'pending' ? 'rgba(251,191,36,0.2)' : 'rgba(248,113,113,0.2)',
                    }}>
                      {order.status.toUpperCase()}
                    </span>
                  </td>
                  <td style={{ padding: 15, fontSize: '14px', fontWeight: '600', color: '#FCD34D' }}>${order.total}</td>
                  <td style={{ padding: 15 }}>
                    {order.products.map((p, i) => (
                      <div key={i} style={{ fontSize: '12px', marginBottom: 5 }}>
                        {p.product?.name || 'Item'} ({p.quantity})
                      </div>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <style>{`
        @keyframes glow {
          from { text-shadow: 0 0 10px rgba(252,211,77,0.5); }
          to { text-shadow: 0 0 20px rgba(252,211,77,0.8); }
        }
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.6; }
          50% { transform: translateY(-10px) rotate(180deg); opacity: 1; }
        }
        @media (max-width: 768px) {
          table { fontSize: 12px; }
          th, td { padding: 10px 8px; }
          div[style*="overflowX: 'auto'"] { fontSize: 14px; }
        }
      `}</style>
    </div>
  );
}