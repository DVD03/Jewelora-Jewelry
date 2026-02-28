import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../contexts/AuthContext';

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const { user, token, login } = useContext(AuthContext);

  useEffect(() => {
    if (user) {
      setCart(user.cart || []);
    }
  }, [user]);

  const updateQuantity = async (index, qty) => {
    if (qty < 1) return;
    setLoading(true);
    const newCart = [...cart];
    newCart[index].quantity = qty;
    setCart(newCart);
    try {
      await axios.put(
        'http://localhost:5000/api/profile/cart',
        { cart: newCart },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setMessage('Cart updated successfully!');
      const updatedUser = { ...user, cart: newCart };
      login({ user: updatedUser, token });
    } catch (err) {
      console.error('Error updating cart:', err.response?.data || err);
      setMessage(err.response?.data?.error || 'Error updating cart');
    } finally {
      setLoading(false);
    }
  };

  const removeItem = async (index) => {
    setLoading(true);
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
    try {
      await axios.put(
        'http://localhost:5000/api/profile/cart',
        { cart: newCart },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setMessage('Item removed from cart!');
      const updatedUser = { ...user, cart: newCart };
      login({ user: updatedUser, token });
    } catch (err) {
      console.error('Error removing item:', err.response?.data || err);
      setMessage(err.response?.data?.error || 'Error updating cart');
    } finally {
      setLoading(false);
    }
  };

  const placeOrder = async () => {
    if (!cart.length) {
      setMessage('Cart is empty');
      return;
    }
    setLoading(true);
    try {
      const products = cart.map((item) => ({
        product: item.product._id,
        quantity: item.quantity,
      }));
      const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
      await axios.post(
        'http://localhost:5000/api/orders',
        { products, total },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setCart([]);
      setMessage('Order placed successfully!');
      const updatedUser = { ...user, cart: [] };
      login({ user: updatedUser, token });
      setShowModal(false);
    } catch (err) {
      console.error('Error placing order:', err.response?.data || err);
      setMessage(err.response?.data?.error || 'Error placing order');
      setShowModal(false);
    } finally {
      setLoading(false);
    }
  };

  const total = cart.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0);
  const progress = Math.min((total / 500) * 100, 100);

  if (!user) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0F172A, #1E293B, #334155)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            textAlign: 'center',
            fontSize: '2rem',
            fontWeight: 'bold',
            color: '#F1F5F9',
            animation: 'glow 2s infinite alternate',
            textShadow: '0 0 20px rgba(252,211,77,0.5)',
          }}
        >
          Please login to view your cart.
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0F172A, #1E293B, #334155)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Animated particles */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: `${2 + Math.random() * 4}px`,
              height: `${2 + Math.random() * 4}px`,
              background: '#FCD34D',
              borderRadius: '50%',
              opacity: 0.6,
              animation: `float ${4 + Math.random() * 6}s ease-in-out infinite`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '2rem',
          position: 'relative',
          zIndex: 10,
        }}
      >
        <h2
          style={{
            fontSize: '2.5rem',
            fontWeight: '900',
            color: '#F1F5F9',
            marginBottom: '2rem',
            textAlign: 'center',
            textShadow: '0 0 20px rgba(252,211,77,0.5)',
            animation: 'glow 2s infinite alternate',
          }}
        >
          Your Sparkling Cart
        </h2>
        {message && (
          <p
            style={{
              fontSize: '1.2rem',
              padding: '1rem 1.5rem',
              borderRadius: '12px',
              marginBottom: '1.5rem',
              boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
              animation: 'fadeIn 0.5s ease-out',
              background: message.includes('success') ? 'rgba(252,211,77,0.1)' : 'rgba(248,113,113,0.1)',
              color: message.includes('success') ? '#FCD34D' : '#F87171',
              border: `1px solid ${message.includes('success') ? 'rgba(252,211,77,0.3)' : 'rgba(248,113,113,0.3)'}`,
              textAlign: 'center',
              backdropFilter: 'blur(10px)',
            }}
          >
            {message}
          </p>
        )}
        {loading && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              marginBottom: '1.5rem',
            }}
          >
            <div
              style={{
                width: '3rem',
                height: '3rem',
                border: '4px solid rgba(252,211,77,0.3)',
                borderTop: '4px solid #FCD34D',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
              }}
            ></div>
          </div>
        )}
        {cart.length === 0 ? (
          <p
            style={{
              textAlign: 'center',
              color: '#E5E7EB',
              fontSize: '1.5rem',
              animation: 'fadeIn 0.5s ease-out',
              textShadow: '0 0 10px rgba(252,211,77,0.3)',
            }}
          >
            Your cart is empty. Discover our collection!
          </p>
        ) : (
          <>
            <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
              {cart.map((item, i) => (
                <div
                  key={i}
                  style={{
                    background: 'rgba(30, 41, 59, 0.95)',
                    borderRadius: '16px',
                    padding: '1.5rem',
                    boxShadow: '0 8px 25px rgba(0,0,0,0.4)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    animation: `cardEntry ${0.5 + i * 0.2}s ease-out`,
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    border: '1px solid rgba(139,92,246,0.2)',
                    backdropFilter: 'blur(10px)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.02)';
                    e.currentTarget.style.boxShadow = '0 12px 35px rgba(139,92,246,0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.4)';
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#F1F5F9', marginBottom: '0.5rem' }}>
                      {item.product?.name} - {item.product?.material} with {item.product?.gemstone}
                    </h3>
                    <p style={{ color: '#E5E7EB', margin: '0.5rem 0' }}>Price: ${item.product?.price}</p>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      marginTop: '1rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    <input
                      type="number"
                      min={1}
                      value={item.quantity}
                      onChange={(e) => updateQuantity(i, Number(e.target.value))}
                      style={{
                        width: '5rem',
                        padding: '0.5rem',
                        border: '1px solid rgba(139,92,246,0.3)',
                        borderRadius: '8px',
                        outline: 'none',
                        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                        background: 'rgba(15,23,42,0.8)',
                        color: '#F1F5F9',
                        backdropFilter: 'blur(10px)',
                        minHeight: '44px',
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#FCD34D';
                        e.target.style.boxShadow = '0 0 8px rgba(252,211,77,0.5)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = 'rgba(139,92,246,0.3)';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                    <p style={{ fontSize: '1.25rem', fontWeight: '600', color: '#FCD34D' }}>
                      ${item.product?.price * item.quantity}
                    </p>
                    <button
                      onClick={() => removeItem(i)}
                      style={{
                        padding: '0.5rem 1rem',
                        background: 'linear-gradient(45deg, #EF4444, #F87171)',
                        color: '#F1F5F9',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        minHeight: '44px',
                        boxShadow: '0 2px 8px rgba(239,68,68,0.3)',
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background = 'linear-gradient(45deg, #DC2626, #EF4444)';
                        e.target.style.transform = 'scale(1.05)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = 'linear-gradient(45deg, #EF4444, #F87171)';
                        e.target.style.transform = 'scale(1)';
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '2rem', textAlign: 'right', background: 'rgba(30, 41, 59, 0.95)', padding: '1.5rem', borderRadius: '16px', border: '1px solid rgba(139,92,246,0.2)' }}>
              <div
                style={{
                  fontSize: '1.75rem',
                  fontWeight: '800',
                  color: '#F1F5F9',
                  marginBottom: '1rem',
                  textShadow: '0 0 15px rgba(252,211,77,0.5)',
                  animation: 'glow 2s infinite alternate',
                }}
              >
                Total: ${total}
              </div>
              <div
                style={{
                  width: '100%',
                  background: 'rgba(75,85,99,0.5)',
                  borderRadius: '9999px',
                  height: '0.75rem',
                  marginBottom: '1rem',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${progress}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, #8B5CF6, #EC4899)',
                    borderRadius: '9999px',
                    transition: 'width 0.5s ease',
                    animation: 'progressGlow 1.5s infinite ease-in-out',
                    boxShadow: '0 0 10px rgba(139,92,246,0.5)',
                  }}
                ></div>
              </div>
              <button
                onClick={() => setShowModal(true)}
                style={{
                  padding: '0.75rem 1.5rem',
                  background: cart.length ? 'linear-gradient(45deg, #8B5CF6, #EC4899)' : 'rgba(75,85,99,0.5)',
                  color: '#F1F5F9',
                  border: 'none',
                  borderRadius: '12px',
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  cursor: cart.length ? 'pointer' : 'not-allowed',
                  transition: 'all 0.3s ease',
                  minHeight: '48px',
                  boxShadow: cart.length ? '0 4px 15px rgba(139,92,246,0.5)' : 'none',
                }}
                disabled={!cart.length}
                onMouseEnter={(e) => {
                  if (cart.length) {
                    e.target.style.background = 'linear-gradient(45deg, #EC4899, #FCD34D)';
                    e.target.style.transform = 'scale(1.05)';
                    e.target.style.boxShadow = '0 6px 20px rgba(139,92,246,0.6)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (cart.length) {
                    e.target.style.background = 'linear-gradient(45deg, #8B5CF6, #EC4899)';
                    e.target.style.transform = 'scale(1)';
                    e.target.style.boxShadow = '0 4px 15px rgba(139,92,246,0.5)';
                  }
                }}
              >
                Place Order
              </button>
            </div>
          </>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 50,
            animation: 'fadeIn 0.3s ease-out',
            backdropFilter: 'blur(10px)',
          }}
        >
          <div
            style={{
              background: 'rgba(30, 41, 59, 0.95)',
              borderRadius: '16px',
              padding: '2rem',
              maxWidth: '500px',
              width: '90%',
              boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
              animation: 'modalPop 0.4s ease-out',
              border: '1px solid rgba(139,92,246,0.2)',
            }}
          >
            <h3
              style={{
                fontSize: '1.75rem',
                fontWeight: '800',
                color: '#F1F5F9',
                marginBottom: '1rem',
                textShadow: '0 0 10px rgba(252,211,77,0.3)',
              }}
            >
              Confirm Order
            </h3>
            <p style={{ color: '#E5E7EB', marginBottom: '1.5rem' }}>
              Proceed with order for ${total}?
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  padding: '0.75rem 1.5rem',
                  background: 'rgba(75,85,99,0.5)',
                  color: '#F1F5F9',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  minHeight: '44px',
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(51,65,85,0.8)';
                  e.target.style.transform = 'scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(75,85,99,0.5)';
                  e.target.style.transform = 'scale(1)';
                }}
              >
                Cancel
              </button>
              <button
                onClick={placeOrder}
                style={{
                  padding: '0.75rem 1.5rem',
                  background: 'linear-gradient(45deg, #8B5CF6, #EC4899)',
                  color: '#F1F5F9',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  minHeight: '44px',
                  boxShadow: '0 4px 15px rgba(139,92,246,0.5)',
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'linear-gradient(45deg, #EC4899, #FCD34D)';
                  e.target.style.transform = 'scale(1.05)';
                  e.target.style.boxShadow = '0 6px 20px rgba(139,92,246,0.6)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'linear-gradient(45deg, #8B5CF6, #EC4899)';
                  e.target.style.transform = 'scale(1)';
                  e.target.style.boxShadow = '0 4px 15px rgba(139,92,246,0.5)';
                }}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.6; }
          50% { transform: translateY(-20px) rotate(180deg); opacity: 1; }
        }
        @keyframes slideIn {
          0% { opacity: 0; transform: translateY(-30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes cardEntry {
          0% { opacity: 0; transform: translateX(-50px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        @keyframes modalPop {
          0% { opacity: 0; transform: scale(0.7); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes glow {
          0% { text-shadow: 0 0 10px rgba(252,211,77,0.5); }
          100% { text-shadow: 0 0 20px rgba(252,211,77,0.8), 0 0 30px rgba(139,92,246,0.6); }
        }
        @keyframes progressGlow {
          0% { box-shadow: 0 0 5px rgba(139,92,246,0.5); }
          50% { box-shadow: 0 0 15px rgba(139,92,246,0.8); }
          100% { box-shadow: 0 0 5px rgba(139,92,246,0.5); }
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @media (max-width: 768px) {
          div[style*="grid-template-columns"] { grid-template-columns: 1fr; }
          div[style*="text-align: 'right'"] { text-align: center; }
          button[style*="minHeight: '44px'"] { width: 100%; margin-top: 10px; }
        }
      `}</style>
    </div>
  );
}