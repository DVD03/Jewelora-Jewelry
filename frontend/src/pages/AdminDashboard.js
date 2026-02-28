import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../contexts/AuthContext';

const categories = [
  'Necklaces',
  'Earrings',
  'Rings',
  'Bracelets',
  'Pendants',
  'Watches',
  'Custom Designs',
];

const materials = ['Gold', 'Silver', 'Platinum', 'Rose Gold'];
const gemstones = ['Diamond', 'Ruby', 'Emerald', 'Sapphire', 'None'];

export default function AdminDashboard() {
  const { token } = useContext(AuthContext);
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [customOrders, setCustomOrders] = useState([]);
  const [editProduct, setEditProduct] = useState(null);
  const [message, setMessage] = useState('');
  const [viewUser, setViewUser] = useState(null);
  const [userOrders, setUserOrders] = useState([]);

  useEffect(() => {
    if (tab === 'products') fetchProducts();
    if (tab === 'users') fetchUsers();
    if (tab === 'orders') fetchOrders();
    if (tab === 'custom-orders') fetchCustomOrders();
  }, [tab]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/products', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(res.data);
    } catch (err) {
      console.error('Error fetching jewelry products:', err);
      setMessage(err.response?.data?.error || 'Error fetching products');
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/users', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch (err) {
      console.error('Error fetching users:', err);
      setMessage(err.response?.data?.error || 'Error fetching users');
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/orders', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOrders(res.data);
    } catch (err) {
      console.error('Error fetching orders:', err);
      setMessage(err.response?.data?.error || 'Error fetching orders');
    }
  };

  const fetchCustomOrders = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/custom-orders', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCustomOrders(res.data);
    } catch (err) {
      console.error('Error fetching custom orders:', err);
      setMessage(err.response?.data?.error || 'Error fetching custom orders');
    }
  };

  const deleteProduct = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage('Product deleted successfully!');
      fetchProducts();
    } catch (err) {
      console.error('Error deleting product:', err);
      setMessage(err.response?.data?.error || 'Error deleting product');
    }
  };

  const deleteUser = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage('User deleted successfully!');
      fetchUsers();
    } catch (err) {
      console.error('Error deleting user:', err);
      setMessage(err.response?.data?.error || 'Error deleting user');
    }
  };

  const deleteOrder = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/orders/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage('Order deleted successfully!');
      fetchOrders();
    } catch (err) {
      console.error('Error deleting order:', err);
      setMessage(err.response?.data?.error || 'Error deleting order');
    }
  };

  const deleteCustomOrder = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/custom-orders/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage('Custom order deleted successfully!');
      fetchCustomOrders();
    } catch (err) {
      console.error('Error deleting custom order:', err);
      setMessage(err.response?.data?.error || 'Error deleting custom order');
    }
  };

  const handleEditProduct = (product) => {
    setEditProduct(product || { material: materials[0], gemstone: gemstones[0] });
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    try {
      if (editProduct && editProduct._id) {
        await axios.put(`http://localhost:5000/api/products/${editProduct._id}`, formData, {
          headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' },
        });
        setMessage('Product updated successfully!');
      } else {
        await axios.post('http://localhost:5000/api/products', formData, {
          headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' },
        });
        setMessage('Product added successfully!');
      }
      setEditProduct(null);
      fetchProducts();
    } catch (err) {
      console.error('Error saving product:', err);
      setMessage(err.response?.data?.error || 'Error saving product');
    }
  };

  const viewUserDetails = async (user) => {
    setViewUser(user);
    try {
      const res = await axios.get(`http://localhost:5000/api/orders/user/${user._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUserOrders(res.data);
    } catch (err) {
      console.error('Error fetching user orders:', err);
      setMessage(err.response?.data?.error || 'Error fetching user orders');
    }
  };

  const closeUserDetails = () => {
    setViewUser(null);
    setUserOrders([]);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0F172A, #1E293B, #334155)',
        padding: '60px 20px',
        position: 'relative',
        overflow: 'hidden',
        animation: 'fadeIn 1.2s ease-in-out',
        border: 'none', // No border
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
          animation: 'pulse 4s infinite ease-in-out',
        }}
      />
      {/* Floating particles */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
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
              animation: `float ${3 + i * 0.5}s ease-in-out infinite`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.4}s`,
            }}
          />
        ))}
      </div>
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: 30,
          fontFamily: "'Poppins', sans-serif",
          background: 'rgba(15, 23, 42, 0.95)',
          backdropFilter: 'blur(20px)',
          borderRadius: 20,
          boxShadow: '0 20px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(252,211,77,0.1)',
          border: '1px solid rgba(139,92,246,0.2)',
          position: 'relative',
          zIndex: 1,
          transform: 'translateY(20px)',
          opacity: 0,
          animation: 'slideUp 0.8s ease-out forwards',
        }}
      >
        <h2
          style={{
            color: '#FCD34D',
            marginBottom: 25,
            fontSize: '32px',
            fontWeight: '800',
            textAlign: 'center',
            letterSpacing: '1px',
            transition: 'color 0.3s ease',
            textShadow: '0 0 15px rgba(252, 211, 77, 0.5)',
            animation: 'glow 2s infinite alternate',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#EC4899')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#FCD34D')}
        >
          Jewelora Admin Dashboard
        </h2>
        <div
          style={{
            marginBottom: 30,
            display: 'flex',
            gap: 15,
            justifyContent: 'center',
            flexWrap: 'wrap',
            transform: 'translateY(20px)',
            opacity: 0,
            animation: 'slideUp 0.8s ease-out forwards',
            animationDelay: '0.2s',
          }}
        >
          {['products', 'users', 'orders', 'custom-orders'].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                padding: '12px 30px',
                background: tab === t ? 'linear-gradient(45deg, #8B5CF6, #EC4899)' : 'rgba(30, 41, 59, 0.8)',
                color: tab === t ? '#F1F5F9' : '#E5E7EB',
                border: '1px solid rgba(139,92,246,0.3)',
                borderRadius: 12,
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: '700',
                transition: 'all 0.3s ease',
                boxShadow: tab === t ? '0 4px 15px rgba(139,92,246,0.5)' : '0 2px 5px rgba(0,0,0,0.2)',
                backdropFilter: 'blur(10px)',
                minHeight: '44px', // Touch-friendly
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = tab === t ? 'linear-gradient(45deg, #EC4899, #FCD34D)' : 'rgba(51, 65, 85, 0.8)';
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(139,92,246,0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = tab === t ? 'linear-gradient(45deg, #8B5CF6, #EC4899)' : 'rgba(30, 41, 59, 0.8)';
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = tab === t ? '0 4px 15px rgba(139,92,246,0.5)' : '0 2px 5px rgba(0,0,0,0.2)';
              }}
            >
              {t.charAt(0).toUpperCase() + t.slice(1).replace('-', ' ')}
            </button>
          ))}
        </div>
        {message && (
          <p
            style={{
              color: message.includes('success') ? '#FCD34D' : '#F87171',
              marginBottom: 20,
              fontSize: '16px',
              fontWeight: '600',
              textAlign: 'center',
              padding: '12px 20px',
              background: message.includes('success') ? 'rgba(252,211,77,0.1)' : 'rgba(248,113,113,0.1)',
              borderRadius: 12,
              border: `1px solid ${message.includes('success') ? 'rgba(252,211,77,0.3)' : 'rgba(248,113,113,0.3)'}`,
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
              opacity: 0,
              animation: 'fadeInError 0.5s ease-in forwards',
              backdropFilter: 'blur(10px)',
            }}
          >
            {message}
          </p>
        )}
        {tab === 'products' && (
          <div>
            <button
              onClick={() => handleEditProduct(null)}
              style={{
                padding: '12px 30px',
                background: 'linear-gradient(45deg, #8B5CF6, #EC4899)',
                color: '#F1F5F9',
                border: 'none',
                borderRadius: 12,
                marginBottom: 25,
                fontSize: '16px',
                fontWeight: '700',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(139,92,246,0.5)',
                transform: 'translateY(20px)',
                opacity: 0,
                animation: 'slideUp 0.8s ease-out forwards',
                animationDelay: '0.4s',
                backdropFilter: 'blur(10px)',
                minHeight: '44px', // Touch-friendly
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'linear-gradient(45deg, #EC4899, #FCD34D)';
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(139,92,246,0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'linear-gradient(45deg, #8B5CF6, #EC4899)';
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(139,92,246,0.5)';
              }}
            >
              Add Jewelry Product
            </button>
            <div
              style={{
                overflowX: 'auto',
                borderRadius: 12,
                boxShadow: '0 8px 25px rgba(0,0,0,0.3)',
                transform: 'translateY(20px)',
                opacity: 0,
                animation: 'slideUp 0.8s ease-out forwards',
                animationDelay: '0.6s',
              }}
            >
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  background: 'rgba(255, 255, 255, 0.95)',
                  color: '#1E293B',
                  borderRadius: 12,
                  overflow: 'hidden',
                  border: 'none', // No border on table
                }}
              >
                <thead>
                  <tr style={{ background: 'linear-gradient(90deg, #8B5CF6, #EC4899)' }}>
                    {['Name', 'Category', 'Price', 'Material', 'Gemstone', 'Status', 'Actions'].map((header) => (
                      <th
                        key={header}
                        style={{
                          padding: 15,
                          textAlign: 'left',
                          fontSize: '16px',
                          fontWeight: '700',
                          color: '#F1F5F9',
                          borderBottom: 'none',
                        }}
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {products.map((p, index) => (
                    <tr
                      key={p._id}
                      style={{
                        borderBottom: '1px solid rgba(139,92,246,0.2)',
                        transition: 'background 0.3s ease',
                        opacity: 0,
                        animation: `slideUp 0.8s ease-out forwards`,
                        animationDelay: `${0.8 + index * 0.1}s`,
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(252,211,77,0.1)')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                    >
                      <td style={{ padding: 15, fontSize: '15px' }}>{p.name}</td>
                      <td style={{ padding: 15, fontSize: '15px' }}>{p.category}</td>
                      <td style={{ padding: 15, fontSize: '15px' }}>${p.price}</td>
                      <td style={{ padding: 15, fontSize: '15px' }}>{p.material}</td>
                      <td style={{ padding: 15, fontSize: '15px' }}>{p.gemstone}</td>
                      <td style={{ padding: 15, fontSize: '15px' }}>
                        <span
                          style={{
                            color: p.soldOut ? '#F87171' : '#FCD34D',
                            fontWeight: '600',
                            padding: '5px 10px',
                            borderRadius: 6,
                            background: p.soldOut ? 'rgba(248,113,113,0.2)' : 'rgba(252,211,77,0.2)',
                            boxShadow: p.soldOut ? '0 0 5px rgba(248,113,113,0.3)' : '0 0 5px rgba(252,211,77,0.3)',
                          }}
                        >
                          {p.soldOut ? 'Sold Out' : 'Available'}
                        </span>
                      </td>
                      <td style={{ padding: 15, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                        <button
                          onClick={() => handleEditProduct(p)}
                          style={{
                            padding: '8px 16px',
                            background: 'linear-gradient(45deg, #8B5CF6, #EC4899)',
                            color: '#F1F5F9',
                            border: 'none',
                            borderRadius: 6,
                            fontSize: '14px',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            boxShadow: '0 2px 8px rgba(139,92,246,0.5)',
                            minHeight: '44px', // Touch-friendly
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'linear-gradient(45deg, #EC4899, #FCD34D)';
                            e.currentTarget.style.transform = 'scale(1.05)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'linear-gradient(45deg, #8B5CF6, #EC4899)';
                            e.currentTarget.style.transform = 'scale(1)';
                          }}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteProduct(p._id)}
                          style={{
                            padding: '8px 16px',
                            background: 'linear-gradient(45deg, #EF4444, #F87171)',
                            color: '#F1F5F9',
                            border: 'none',
                            borderRadius: 6,
                            fontSize: '14px',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            boxShadow: '0 2px 8px rgba(239,68,68,0.5)',
                            minHeight: '44px', // Touch-friendly
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'linear-gradient(45deg, #DC2626, #EF4444)';
                            e.currentTarget.style.transform = 'scale(1.05)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'linear-gradient(45deg, #EF4444, #F87171)';
                            e.currentTarget.style.transform = 'scale(1)';
                          }}
                        >
                          Delete
                        </button>
                        <button
                          onClick={async () => {
                            await axios.patch(
                              `http://localhost:5000/api/products/${p._id}/soldout`,
                              {},
                              {
                                headers: { Authorization: `Bearer ${token}` },
                              }
                            );
                            fetchProducts();
                          }}
                          style={{
                            padding: '8px 16px',
                            background: 'linear-gradient(45deg, #8B5CF6, #EC4899)',
                            color: '#F1F5F9',
                            border: 'none',
                            borderRadius: 6,
                            fontSize: '14px',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            boxShadow: '0 2px 8px rgba(139,92,246,0.5)',
                            minHeight: '44px', // Touch-friendly
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'linear-gradient(45deg, #EC4899, #FCD34D)';
                            e.currentTarget.style.transform = 'scale(1.05)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'linear-gradient(45deg, #8B5CF6, #EC4899)';
                            e.currentTarget.style.transform = 'scale(1)';
                          }}
                        >
                          {p.soldOut ? 'Mark Available' : 'Mark Sold Out'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {editProduct && (
              <form
                onSubmit={handleSaveProduct}
                style={{
                  marginTop: 30,
                  border: '1px solid rgba(139,92,246,0.3)',
                  padding: 30,
                  borderRadius: 12,
                  background: 'rgba(255,255,255,0.95)',
                  boxShadow: '0 8px 25px rgba(0,0,0,0.3)',
                  transform: 'translateY(20px)',
                  opacity: 0,
                  animation: 'slideUp 0.8s ease-out forwards',
                  animationDelay: '0.8s',
                }}
              >
                <h3
                  style={{
                    marginBottom: 25,
                    fontSize: '22px',
                    color: '#8B5CF6',
                    fontWeight: '700',
                    textAlign: 'center',
                    textShadow: '0 0 10px rgba(139,92,246,0.3)',
                  }}
                >
                  {editProduct._id ? 'Edit Jewelry Product' : 'Add Jewelry Product'}
                </h3>
                <input
                  name="name"
                  defaultValue={editProduct.name || ''}
                  placeholder="Name (e.g., Elegant Diamond Necklace)"
                  required
                  style={{
                    width: '100%',
                    marginBottom: 20,
                    padding: 12,
                    borderRadius: 8,
                    border: '1px solid rgba(139,92,246,0.3)',
                    fontSize: '15px',
                    fontFamily: "'Poppins', sans-serif",
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                    background: 'rgba(15,23,42,0.8)',
                    color: '#F1F5F9',
                    backdropFilter: 'blur(10px)',
                    minHeight: '44px', // Touch-friendly
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#EC4899';
                    e.currentTarget.style.boxShadow = '0 0 8px rgba(236,72,153,0.3)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(139,92,246,0.3)';
                    e.currentTarget.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
                  }}
                />
                <textarea
                  name="description"
                  defaultValue={editProduct.description || ''}
                  placeholder="Description (e.g., Sparkling diamond necklace for timeless elegance)"
                  style={{
                    width: '100%',
                    marginBottom: 20,
                    padding: 12,
                    borderRadius: 8,
                    border: '1px solid rgba(139,92,246,0.3)',
                    fontSize: '15px',
                    fontFamily: "'Poppins', sans-serif",
                    minHeight: 120,
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                    background: 'rgba(15,23,42,0.8)',
                    color: '#F1F5F9',
                    backdropFilter: 'blur(10px)',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#EC4899';
                    e.currentTarget.style.boxShadow = '0 0 8px rgba(236,72,153,0.3)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(139,92,246,0.3)';
                    e.currentTarget.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
                  }}
                />
                <input
                  name="price"
                  type="number"
                  defaultValue={editProduct.price || ''}
                  placeholder="Price"
                  required
                  step="0.01"
                  style={{
                    width: '100%',
                    marginBottom: 20,
                    padding: 12,
                    borderRadius: 8,
                    border: '1px solid rgba(139,92,246,0.3)',
                    fontSize: '15px',
                    fontFamily: "'Poppins', sans-serif",
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                    background: 'rgba(15,23,42,0.8)',
                    color: '#F1F5F9',
                    backdropFilter: 'blur(10px)',
                    minHeight: '44px', // Touch-friendly
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#EC4899';
                    e.currentTarget.style.boxShadow = '0 0 8px rgba(236,72,153,0.3)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(139,92,246,0.3)';
                    e.currentTarget.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
                  }}
                />
                <select
                  name="category"
                  defaultValue={editProduct.category || ''}
                  required
                  style={{
                    width: '100%',
                    marginBottom: 20,
                    padding: 12,
                    borderRadius: 8,
                    border: '1px solid rgba(139,92,246,0.3)',
                    fontSize: '15px',
                    fontFamily: "'Poppins', sans-serif",
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                    background: 'rgba(15,23,42,0.8)',
                    color: '#F1F5F9',
                    backdropFilter: 'blur(10px)',
                    minHeight: '44px', // Touch-friendly
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#EC4899';
                    e.currentTarget.style.boxShadow = '0 0 8px rgba(236,72,153,0.3)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(139,92,246,0.3)';
                    e.currentTarget.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
                  }}
                >
                  <option value="">Select Category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <select
                  name="material"
                  defaultValue={editProduct.material || ''}
                  required
                  style={{
                    width: '100%',
                    marginBottom: 20,
                    padding: 12,
                    borderRadius: 8,
                    border: '1px solid rgba(139,92,246,0.3)',
                    fontSize: '15px',
                    fontFamily: "'Poppins', sans-serif",
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                    background: 'rgba(15,23,42,0.8)',
                    color: '#F1F5F9',
                    backdropFilter: 'blur(10px)',
                    minHeight: '44px', // Touch-friendly
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#EC4899';
                    e.currentTarget.style.boxShadow = '0 0 8px rgba(236,72,153,0.3)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(139,92,246,0.3)';
                    e.currentTarget.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
                  }}
                >
                  <option value="">Select Material</option>
                  {materials.map((mat) => (
                    <option key={mat} value={mat}>
                      {mat}
                    </option>
                  ))}
                </select>
                <select
                  name="gemstone"
                  defaultValue={editProduct.gemstone || ''}
                  style={{
                    width: '100%',
                    marginBottom: 20,
                    padding: 12,
                    borderRadius: 8,
                    border: '1px solid rgba(139,92,246,0.3)',
                    fontSize: '15px',
                    fontFamily: "'Poppins', sans-serif",
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                    background: 'rgba(15,23,42,0.8)',
                    color: '#F1F5F9',
                    backdropFilter: 'blur(10px)',
                    minHeight: '44px', // Touch-friendly
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#EC4899';
                    e.currentTarget.style.boxShadow = '0 0 8px rgba(236,72,153,0.3)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(139,92,246,0.3)';
                    e.currentTarget.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
                  }}
                >
                  <option value="">Select Gemstone</option>
                  {gemstones.map((gem) => (
                    <option key={gem} value={gem}>
                      {gem}
                    </option>
                  ))}
                </select>
                <input
                  name="images"
                  type="file"
                  multiple
                  accept="image/*"
                  style={{
                    marginBottom: 20,
                    fontSize: '15px',
                    fontFamily: "'Poppins', sans-serif",
                    padding: 12,
                    borderRadius: 8,
                    border: '1px solid rgba(139,92,246,0.3)',
                    background: 'rgba(15,23,42,0.8)',
                    color: '#F1F5F9',
                    minHeight: '44px', // Touch-friendly
                  }}
                />
                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: 20,
                    fontSize: '15px',
                    color: '#E5E7EB',
                  }}
                >
                  <input
                    name="soldOut"
                    type="checkbox"
                    defaultChecked={editProduct.soldOut}
                    style={{
                      marginRight: 10,
                      transform: 'scale(1.2)',
                      cursor: 'pointer',
                    }}
                  />
                  <span style={{ fontWeight: '600', color: '#1E293B' }}>Sold Out</span>
                </label>
                <div style={{ display: 'flex', gap: 15, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button
                    type="submit"
                    style={{
                      padding: '12px 30px',
                      background: 'linear-gradient(45deg, #8B5CF6, #EC4899)',
                      color: '#F1F5F9',
                      border: 'none',
                      borderRadius: 12,
                      fontSize: '16px',
                      fontWeight: '700',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 4px 15px rgba(139,92,246,0.5)',
                      backdropFilter: 'blur(10px)',
                      minHeight: '44px', // Touch-friendly
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'linear-gradient(45deg, #EC4899, #FCD34D)';
                      e.currentTarget.style.transform = 'scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'linear-gradient(45deg, #8B5CF6, #EC4899)';
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditProduct(null)}
                    style={{
                      padding: '12px 30px',
                      background: 'linear-gradient(45deg, #6B7280, #9CA3AF)',
                      color: '#F1F5F9',
                      border: 'none',
                      borderRadius: 12,
                      fontSize: '16px',
                      fontWeight: '700',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 4px 15px rgba(107,114,128,0.5)',
                      backdropFilter: 'blur(10px)',
                      minHeight: '44px', // Touch-friendly
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'linear-gradient(45deg, #4B5563, #6B7280)';
                      e.currentTarget.style.transform = 'scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'linear-gradient(45deg, #6B7280, #9CA3AF)';
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
        {tab === 'users' && (
          <div>
            <div style={{ overflowX: 'auto', borderRadius: 12, boxShadow: '0 8px 25px rgba(0,0,0,0.3)' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', background: 'rgba(255,255,255,0.95)', color: '#1E293B', border: 'none' }}>
                <thead>
                  <tr style={{ background: 'linear-gradient(90deg, #8B5CF6, #EC4899)' }}>
                    <th style={{ padding: 15, color: '#F1F5F9', borderBottom: 'none' }}>Username</th>
                    <th style={{ padding: 15, color: '#F1F5F9', borderBottom: 'none' }}>Email</th>
                    <th style={{ padding: 15, color: '#F1F5F9', borderBottom: 'none' }}>Role</th>
                    <th style={{ padding: 15, color: '#F1F5F9', borderBottom: 'none' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u, index) => (
                    <tr key={u._id} style={{ borderBottom: '1px solid rgba(139,92,246,0.2)', animation: `slideUp 0.8s ease-out forwards`, animationDelay: `${0.8 + index * 0.1}s` }}>
                      <td style={{ padding: 15 }}>{u.username}</td>
                      <td style={{ padding: 15 }}>{u.email}</td>
                      <td style={{ padding: 15 }}>{u.role}</td>
                      <td style={{ padding: 15 }}>
                        <button onClick={() => viewUserDetails(u)} style={{ padding: '8px 16px', background: 'linear-gradient(45deg, #8B5CF6, #EC4899)', color: '#F1F5F9', border: 'none', borderRadius: 6, marginRight: 5, minHeight: '44px' }}>View</button>
                        <button onClick={() => deleteUser(u._id)} style={{ padding: '8px 16px', background: 'linear-gradient(45deg, #EF4444, #F87171)', color: '#F1F5F9', border: 'none', borderRadius: 6, minHeight: '44px' }}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {viewUser && (
              <div style={{ marginTop: 20, padding: 20, background: 'rgba(30,41,59,0.8)', borderRadius: 12, color: '#F1F5F9', border: 'none' }}>
                <h4>User: {viewUser.username}</h4>
                <p>Orders: {userOrders.length}</p>
                <button onClick={closeUserDetails} style={{ background: 'linear-gradient(45deg, #6B7280, #9CA3AF)', color: '#F1F5F9', border: 'none', padding: '8px 16px', borderRadius: 6, minHeight: '44px' }}>Close</button>
              </div>
            )}
          </div>
        )}
        {tab === 'orders' && (
          <div>
            <div style={{ overflowX: 'auto', borderRadius: 12, boxShadow: '0 8px 25px rgba(0,0,0,0.3)' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', background: 'rgba(255,255,255,0.95)', color: '#1E293B', border: 'none' }}>
                <thead>
                  <tr style={{ background: 'linear-gradient(90deg, #8B5CF6, #EC4899)' }}>
                    <th style={{ padding: 15, color: '#F1F5F9', borderBottom: 'none' }}>ID</th>
                    <th style={{ padding: 15, color: '#F1F5F9', borderBottom: 'none' }}>User</th>
                    <th style={{ padding: 15, color: '#F1F5F9', borderBottom: 'none' }}>Total</th>
                    <th style={{ padding: 15, color: '#F1F5F9', borderBottom: 'none' }}>Status</th>
                    <th style={{ padding: 15, color: '#F1F5F9', borderBottom: 'none' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o, index) => (
                    <tr key={o._id} style={{ borderBottom: '1px solid rgba(139,92,246,0.2)', animation: `slideUp 0.8s ease-out forwards`, animationDelay: `${0.8 + index * 0.1}s` }}>
                      <td style={{ padding: 15 }}>{o._id}</td>
                      <td style={{ padding: 15 }}>{o.user?.username}</td>
                      <td style={{ padding: 15 }}>${o.total}</td>
                      <td style={{ padding: 15 }}>{o.status}</td>
                      <td style={{ padding: 15 }}>
                        <button onClick={() => deleteOrder(o._id)} style={{ padding: '8px 16px', background: 'linear-gradient(45deg, #EF4444, #F87171)', color: '#F1F5F9', border: 'none', borderRadius: 6, minHeight: '44px' }}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        {tab === 'custom-orders' && (
          <div>
            <div style={{ overflowX: 'auto', borderRadius: 12, boxShadow: '0 8px 25px rgba(0,0,0,0.3)' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', background: 'rgba(255,255,255,0.95)', color: '#1E293B', border: 'none' }}>
                <thead>
                  <tr style={{ background: 'linear-gradient(90deg, #8B5CF6, #EC4899)' }}>
                    {['Order ID', 'User', 'Description', 'Materials', 'Budget', 'Status', 'Actions'].map((header) => (
                      <th
                        key={header}
                        style={{
                          padding: 15,
                          textAlign: 'left',
                          fontSize: '16px',
                          fontWeight: '700',
                          color: '#F1F5F9',
                          borderBottom: 'none',
                        }}
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {customOrders.map((o, index) => (
                    <tr
                      key={o._id}
                      style={{
                        borderBottom: '1px solid rgba(139,92,246,0.2)',
                        transition: 'background 0.3s ease',
                        opacity: 0,
                        animation: `slideUp 0.8s ease-out forwards`,
                        animationDelay: `${0.8 + index * 0.1}s`,
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(252,211,77,0.1)')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                    >
                      <td style={{ padding: 15, fontSize: '15px' }}>{o._id}</td>
                      <td style={{ padding: 15, fontSize: '15px' }}>{o.user?.username}</td>
                      <td style={{ padding: 15, fontSize: '15px' }}>{o.designDescription}</td>
                      <td style={{ padding: 15, fontSize: '15px' }}>{o.materials}</td>
                      <td style={{ padding: 15, fontSize: '15px' }}>${o.budget}</td>
                      <td style={{ padding: 15, fontSize: '15px' }}>{o.status}</td>
                      <td style={{ padding: 15 }}>
                        <button
                          onClick={() => deleteCustomOrder(o._id)}
                          style={{
                            padding: '8px 16px',
                            background: 'linear-gradient(45deg, #EF4444, #F87171)',
                            color: '#F1F5F9',
                            border: 'none',
                            borderRadius: 6,
                            fontSize: '14px',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            boxShadow: '0 2px 8px rgba(239,68,68,0.5)',
                            minHeight: '44px', // Touch-friendly
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'linear-gradient(45deg, #DC2626, #EF4444)';
                            e.currentTarget.style.transform = 'scale(1.05)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'linear-gradient(45deg, #EF4444, #F87171)';
                            e.currentTarget.style.transform = 'scale(1)';
                          }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes slideUp {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
          @keyframes fadeInError {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes glow {
            from { text-shadow: 0 0 10px rgba(252,211,77,0.5); }
            to { text-shadow: 0 0 20px rgba(252,211,77,0.8), 0 0 30px rgba(139,92,246,0.6); }
          }
          @keyframes pulse {
            0% { opacity: 0.15; transform: scale(1); }
            50% { opacity: 0.3; transform: scale(1.05); }
            100% { opacity: 0.15; transform: scale(1); }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.6; }
            50% { transform: translateY(-15px) rotate(180deg); opacity: 1; }
          }
          @media (max-width: 768px) {
            div[style*="maxWidth: 1200"] { padding: 20px; }
            table { font-size: 14px; min-width: 600px; }
            th, td { padding: 10px; }
            div[style*="display: 'flex', gap: 15"] { flex-direction: column; }
            button[style*="padding: '12px 30px'"] { width: 100%; min-height: 44px; }
            form[style*="width: '100%'"] { gap: 12px; }
            input, select, textarea { min-height: 44px; font-size: 16px; }
          }
        `}
      </style>
    </div>
  );
}