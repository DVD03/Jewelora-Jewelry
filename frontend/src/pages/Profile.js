import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

export default function Profile() {
  const { user, token } = useContext(AuthContext);
  const [profile, setProfile] = useState({
    fullName: '',
    address: '',
    phone: '',
    avatar: '',
  });
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [customOrders, setCustomOrders] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      setProfile(user.profile || {});
      setCart(user.cart || []);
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
      setError(err.response?.data?.error || 'Error fetching orders');
    }
  };

  const fetchCustomOrders = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/custom-orders/my', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCustomOrders(res.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Error fetching custom orders');
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put('http://localhost:5000/api/profile', profile, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage('Profile updated!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setError(err.response?.data?.error || 'Error updating profile');
    }
  };

  const updateQuantity = async (index, qty) => {
    if (qty < 1) return;
    const newCart = [...cart];
    newCart[index].quantity = qty;
    setCart(newCart);
    try {
      await axios.put('http://localhost:5000/api/profile/cart', { cart: newCart }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage('Cart updated!');
    } catch (err) {
      setError(err.response?.data?.error || 'Error updating cart');
    }
  };

  const removeItem = async (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
    try {
      await axios.put('http://localhost:5000/api/profile/cart', { cart: newCart }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage('Item removed!');
    } catch (err) {
      setError(err.response?.data?.error || 'Error updating cart');
    }
  };

  const placeOrder = async () => {
    if (!cart.length) return;
    try {
      const products = cart.map(item => ({ product: item.product._id, quantity: item.quantity }));
      const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
      await axios.post('http://localhost:5000/api/orders', { products, total }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCart([]);
      setMessage('Order placed!');
      fetchOrders();
    } catch (err) {
      setError(err.response?.data?.error || 'Error placing order');
    }
  };

  if (!user) {
    return <div style={{ textAlign: 'center', color: '#E5E7EB' }}>Please log in.</div>;
  }

  return (
    <div 
      style={{ 
        maxWidth: 1000, 
        margin: '40px auto', 
        padding: 20, 
        background: 'linear-gradient(135deg, #0F172A, #1E293B, #334155)', 
        minHeight: '100vh', 
        color: '#F1F5F9',
        position: 'relative',
        borderRadius: 24,
        overflow: 'hidden',
      }}
    >
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: '3px',
              height: '3px',
              background: '#FCD34D',
              borderRadius: '50%',
              opacity: 0.6,
              animation: `float ${2 + i}s ease-in-out infinite`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.4}s`,
            }}
          />
        ))}
      </div>
      <h2 style={{ color: '#FCD34D', textAlign: 'center', marginBottom: 30, fontSize: '2.5rem', textShadow: '0 0 15px rgba(252,211,77,0.5)' }}>Your Profile ✨</h2>
      {message && <p style={{ color: '#FCD34D', background: 'rgba(252,211,77,0.1)', padding: 12, borderRadius: 12, textAlign: 'center', marginBottom: 20, border: '1px solid rgba(252,211,77,0.3)' }}>{message}</p>}
      {error && <p style={{ color: '#F87171', background: 'rgba(248,113,113,0.1)', padding: 12, borderRadius: 12, textAlign: 'center', marginBottom: 20, border: '1px solid rgba(248,113,113,0.3)' }}>{error}</p>}
      
      <div style={{ marginBottom: 30, background: 'rgba(30,41,59,0.95)', padding: 25, borderRadius: 20, border: '1px solid rgba(139,92,246,0.2)', backdropFilter: 'blur(10px)' }}>
        <h3 style={{ color: '#FCD34D', marginBottom: 20, fontWeight: '700' }}>Personal Details</h3>
        <form onSubmit={handleProfileUpdate} style={{ display: 'grid', gap: 15 }}>
          <input
            type="text"
            placeholder="Full Name"
            value={profile.fullName || ''}
            onChange={e => setProfile({ ...profile, fullName: e.target.value })}
            style={{ 
              padding: 16, 
              borderRadius: 12, 
              border: '1px solid rgba(139,92,246,0.3)', 
              background: 'rgba(15,23,42,0.8)', 
              color: '#F1F5F9',
              fontSize: '16px',
              minHeight: '44px',
              backdropFilter: 'blur(10px)',
            }}
          />
          <input
            type="text"
            placeholder="Address"
            value={profile.address || ''}
            onChange={e => setProfile({ ...profile, address: e.target.value })}
            style={{ 
              padding: 16, 
              borderRadius: 12, 
              border: '1px solid rgba(139,92,246,0.3)', 
              background: 'rgba(15,23,42,0.8)', 
              color: '#F1F5F9',
              fontSize: '16px',
              minHeight: '44px',
              backdropFilter: 'blur(10px)',
            }}
          />
          <input
            type="tel"
            placeholder="Phone"
            value={profile.phone || ''}
            onChange={e => setProfile({ ...profile, phone: e.target.value })}
            style={{ 
              padding: 16, 
              borderRadius: 12, 
              border: '1px solid rgba(139,92,246,0.3)', 
              background: 'rgba(15,23,42,0.8)', 
              color: '#F1F5F9',
              fontSize: '16px',
              minHeight: '44px',
              backdropFilter: 'blur(10px)',
            }}
          />
          <input
            type="text"
            placeholder="Avatar URL"
            value={profile.avatar || ''}
            onChange={e => setProfile({ ...profile, avatar: e.target.value })}
            style={{ 
              padding: 16, 
              borderRadius: 12, 
              border: '1px solid rgba(139,92,246,0.3)', 
              background: 'rgba(15,23,42,0.8)', 
              color: '#F1F5F9',
              fontSize: '16px',
              minHeight: '44px',
              backdropFilter: 'blur(10px)',
            }}
          />
          <button 
            type="submit" 
            style={{ 
              padding: 16, 
              background: 'linear-gradient(45deg, #8B5CF6, #EC4899)', 
              color: '#F1F5F9', 
              border: 'none', 
              borderRadius: 12, 
              fontSize: '16px', 
              fontWeight: '700',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(139,92,246,0.5)',
              minHeight: '44px',
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'linear-gradient(45deg, #EC4899, #FCD34D)';
              e.target.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'linear-gradient(45deg, #8B5CF6, #EC4899)';
              e.target.style.transform = 'scale(1)';
            }}
          >
            Update Profile ✨
          </button>
        </form>
      </div>

      <div style={{ marginBottom: 30, background: 'rgba(30,41,59,0.95)', padding: 25, borderRadius: 20, border: '1px solid rgba(139,92,246,0.2)', backdropFilter: 'blur(10px)' }}>
        <h3 style={{ color: '#FCD34D', marginBottom: 20, fontWeight: '700' }}>Your Cart</h3>
        {cart.length === 0 ? (
          <p style={{ color: '#E5E7EB' }}>Cart is empty. Add some sparkle!</p>
        ) : (
          <>
            <div style={{ overflowX: 'auto', marginBottom: 20 }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', background: 'rgba(255,255,255,0.1)', borderRadius: 12 }}>
                <thead>
                  <tr style={{ background: 'rgba(139,92,246,0.2)' }}>
                    <th style={{ padding: 12, color: '#F1F5F9' }}>Product</th>
                    <th style={{ padding: 12, color: '#F1F5F9' }}>Price</th>
                    <th style={{ padding: 12, color: '#F1F5F9' }}>Quantity</th>
                    <th style={{ padding: 12, color: '#F1F5F9' }}>Total</th>
                    <th style={{ padding: 12, color: '#F1F5F9' }}></th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid rgba(139,92,246,0.1)' }}>
                      <td style={{ padding: 12 }}>{item.product?.name}</td>
                      <td style={{ padding: 12 }}>${item.product?.price}</td>
                      <td style={{ padding: 12 }}>
                        <input
                          type="number"
                          min={1}
                          value={item.quantity}
                          onChange={e => updateQuantity(i, Number(e.target.value))}
                          style={{ width: 50, padding: 4, borderRadius: 4, border: '1px solid rgba(139,92,246,0.3)' }}
                        />
                      </td>
                      <td style={{ padding: 12 }}>${item.product?.price * item.quantity}</td>
                      <td style={{ padding: 12 }}>
                        <button onClick={() => removeItem(i)} style={{ padding: '4px 8px', background: '#EF4444', color: '#F1F5F9', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Remove</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ textAlign: 'right' }}>
              <b style={{ fontSize: '1.2rem', color: '#FCD34D' }}>Total: ${cart.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0)}</b>
              <br />
              <button 
                onClick={placeOrder} 
                style={{ 
                  marginTop: 10, 
                  padding: '12px 24px', 
                  background: 'linear-gradient(45deg, #8B5CF6, #EC4899)', 
                  color: '#F1F5F9', 
                  border: 'none', 
                  borderRadius: 12, 
                  cursor: 'pointer',
                  fontWeight: '600',
                  minHeight: '44px',
                }} 
                disabled={!cart.length}
              >
                Place Order
              </button>
            </div>
          </>
        )}
      </div>

      <div style={{ marginBottom: 30, background: 'rgba(30,41,59,0.95)', padding: 25, borderRadius: 20, border: '1px solid rgba(139,92,246,0.2)', backdropFilter: 'blur(10px)' }}>
        <h3 style={{ color: '#FCD34D', marginBottom: 20, fontWeight: '700' }}>Purchase History</h3>
        {orders.length === 0 ? (
          <p style={{ color: '#E5E7EB' }}>No orders yet.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: 'rgba(255,255,255,0.1)', borderRadius: 12 }}>
              <thead>
                <tr style={{ background: 'rgba(139,92,246,0.2)' }}>
                  <th style={{ padding: 12, color: '#F1F5F9' }}>ID</th>
                  <th style={{ padding: 12, color: '#F1F5F9' }}>Date</th>
                  <th style={{ padding: 12, color: '#F1F5F9' }}>Status</th>
                  <th style={{ padding: 12, color: '#F1F5F9' }}>Total</th>
                  <th style={{ padding: 12, color: '#F1F5F9' }}>Items</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order._id} style={{ borderBottom: '1px solid rgba(139,92,246,0.1)' }}>
                    <td style={{ padding: 12 }}>{order._id.substring(0,8)}...</td>
                    <td style={{ padding: 12 }}>{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td style={{ padding: 12, color: order.status === 'completed' ? '#FCD34D' : '#FBBF24' }}>{order.status}</td>
                    <td style={{ padding: 12, color: '#FCD34D', fontWeight: '600' }}>${order.total}</td>
                    <td style={{ padding: 12 }}>
                      {order.products.length} items
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div style={{ background: 'rgba(30,41,59,0.95)', padding: 25, borderRadius: 20, border: '1px solid rgba(139,92,246,0.2)', backdropFilter: 'blur(10px)' }}>
        <h3 style={{ color: '#FCD34D', marginBottom: 20, fontWeight: '700' }}>Custom Creations</h3>
        {customOrders.length === 0 ? (
          <p style={{ color: '#E5E7EB' }}>No custom orders yet.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: 'rgba(255,255,255,0.1)', borderRadius: 12 }}>
              <thead>
                <tr style={{ background: 'rgba(139,92,246,0.2)' }}>
                  <th style={{ padding: 12, color: '#F1F5F9' }}>ID</th>
                  <th style={{ padding: 12, color: '#F1F5F9' }}>Description</th>
                  <th style={{ padding: 12, color: '#F1F5F9' }}>Materials</th>
                  <th style={{ padding: 12, color: '#F1F5F9' }}>Budget</th>
                  <th style={{ padding: 12, color: '#F1F5F9' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {customOrders.map(order => (
                  <tr key={order._id} style={{ borderBottom: '1px solid rgba(139,92,246,0.1)' }}>
                    <td style={{ padding: 12 }}>{order._id.substring(0,8)}...</td>
                    <td style={{ padding: 12, fontSize: '14px' }}>{order.designDescription.substring(0,50)}...</td>
                    <td style={{ padding: 12 }}>{order.materials}</td>
                    <td style={{ padding: 12 }}>${order.budget}</td>
                    <td style={{ padding: 12, color: order.status === 'completed' ? '#FCD34D' : '#FBBF24' }}>{order.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <Link 
          to="/custom-order" 
          style={{ 
            display: 'inline-block', 
            marginTop: 20, 
            padding: '12px 24px', 
            background: 'linear-gradient(45deg, #8B5CF6, #EC4899)', 
            color: '#F1F5F9', 
            textDecoration: 'none', 
            borderRadius: 12, 
            fontWeight: '600',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 15px rgba(139,92,246,0.5)',
            minHeight: '44px',
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'linear-gradient(45deg, #EC4899, #FCD34D)';
            e.target.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'linear-gradient(45deg, #8B5CF6, #EC4899)';
            e.target.style.transform = 'scale(1)';
          }}
        >
          Create Custom Order ✨
        </Link>
      </div>
      <style>{`
        @keyframes glow {
          from { text-shadow: 0 0 10px rgba(252,211,77,0.5); }
          to { text-shadow: 0 0 20px rgba(252,211,77,0.8); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.6; }
          50% { transform: translateY(-10px) rotate(180deg); opacity: 1; }
        }
        @media (max-width: 768px) {
          form[style*="display: 'grid'"] { grid-template-columns: 1fr; }
          table { fontSize: 12px; }
          th, td { padding: 8px; }
          div[style*="overflowX: 'auto'"] { fontSize: 14px; }
        }
      `}</style>
    </div>
  );
}