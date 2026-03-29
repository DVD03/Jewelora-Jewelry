import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const { user, token, login } = useContext(AuthContext);

  useEffect(() => {
    if (user) setCart(user.cart || []);
  }, [user]);

  const updateCartReq = async (newCart, successMsg) => {
    setLoading(true);
    setCart(newCart);
    try {
      await axios.put(
        'http://localhost:5000/api/profile/cart',
        { cart: newCart },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage(successMsg);
      login({ user: { ...user, cart: newCart }, token });
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.error || 'Error updating cart');
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = (index, qty) => {
    if (qty < 1) return;
    const newCart = [...cart];
    newCart[index].quantity = qty;
    updateCartReq(newCart, 'Quantity updated');
  };

  const removeItem = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    updateCartReq(newCart, 'Item removed');
  };

  const placeOrder = async () => {
    if (!cart.length) return;
    setLoading(true);
    try {
      const products = cart.map((item) => ({
        product: item.product._id,
        quantity: item.quantity,
      }));
      const totalCost = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
      await axios.post(
        'http://localhost:5000/api/orders',
        { products, total: totalCost },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCart([]);
      setMessage('Order placed successfully!');
      login({ user: { ...user, cart: [] }, token });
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

  if (!user) {
    return (
      <div className="container flex-center" style={{ minHeight: '60vh', flexDirection: 'column' }}>
        <h2 className="heading-luxury animate-fade-up" style={{ fontSize: '32px', marginBottom: '20px' }}>Your Cart</h2>
        <p className="text-muted animate-fade-up" style={{ animationDelay: '0.1s', marginBottom: '30px' }}>Please sign in to view your cart.</p>
        <Link to="/login" className="btn-gold animate-fade-up" style={{ animationDelay: '0.2s' }}>Sign In</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '40px 5%', maxWidth: '1200px' }}>
      <h2 className="heading-luxury" style={{ fontSize: '36px', marginBottom: '40px', letterSpacing: '2px' }}>Your Cart</h2>

      {message && (
        <div className="glass-panel animate-fade-up" style={{ padding: '15px 20px', borderRadius: '4px', marginBottom: '30px', borderLeft: message.includes('success') || message.includes('updated') || message.includes('removed') ? '4px solid var(--accent-gold)' : '4px solid #F87171' }}>
          {message}
        </div>
      )}

      {loading && <div className="spinner" style={{ margin: '0 auto 30px' }}></div>}

      {cart.length === 0 ? (
        <div className="flex-center animate-fade-up" style={{ flexDirection: 'column', padding: '60px 20px', background: 'var(--bg-secondary)', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
          <p className="text-muted" style={{ fontSize: '18px', marginBottom: '24px' }}>Your cart is empty.</p>
          <Link to="/" className="btn-outline">Discover Collection</Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
          {cart.map((item, i) => (
            <div key={i} className="glass-panel animate-fade-up" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'center', padding: '24px', borderRadius: '8px', animationDelay: `${i * 0.1}s` }}>
              <div style={{ flex: 1, minWidth: '250px' }}>
                <h3 style={{ fontSize: '20px', fontWeight: '500', marginBottom: '8px' }}>{item.product?.name}</h3>
                <p className="text-muted" style={{ fontSize: '14px', marginBottom: '12px' }}>{item.product?.material} • {item.product?.gemstone}</p>
                <div style={{ color: 'var(--accent-gold)', fontSize: '18px', fontWeight: '600' }}>LKR {item.product?.price?.toLocaleString()}</div>
              </div>

              <div className="flex-center" style={{ gap: '20px', flexWrap: 'wrap' }}>
                <div className="flex-center" style={{ gap: '10px' }}>
                  <button onClick={() => updateQuantity(i, item.quantity - 1)} className="btn-outline" style={{ padding: '6px 12px', minWidth: '40px' }}>-</button>
                  <span style={{ fontSize: '16px', fontWeight: '600', width: '30px', textAlign: 'center' }}>{item.quantity}</span>
                  <button onClick={() => updateQuantity(i, item.quantity + 1)} className="btn-outline" style={{ padding: '6px 12px', minWidth: '40px' }}>+</button>
                </div>

                <div style={{ fontSize: '18px', fontWeight: '600', width: '120px', textAlign: 'right' }}>
                  LKR {(item.product?.price * item.quantity).toLocaleString()}
                </div>

                <button onClick={() => removeItem(i)} className="btn-outline" style={{ border: '1px solid #F87171', color: '#F87171' }}>
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="glass-panel animate-fade-up" style={{ marginTop: '20px', padding: '30px', borderRadius: '8px', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', animationDelay: '0.3s' }}>
            <div style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px', letterSpacing: '1px' }}>
              <span className="text-muted" style={{ fontSize: '18px', fontWeight: '500', marginRight: '16px' }}>Total Amount</span>
              LKR {total.toLocaleString()}
            </div>
            <button onClick={() => setShowModal(true)} className="btn-gold" style={{ padding: '16px 48px', fontSize: '16px' }}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}

      {showModal && (
        <div className="flex-center" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 1100, backdropFilter: 'blur(8px)' }}>
          <div className="glass-panel" style={{ padding: '40px', borderRadius: '8px', maxWidth: '500px', width: '90%', animation: 'fadeUp 0.3s ease' }}>
            <h3 className="heading-luxury" style={{ fontSize: '28px', marginBottom: '16px' }}>Confirm Order</h3>
            <p className="text-muted" style={{ marginBottom: '32px', fontSize: '16px', lineHeight: '1.6' }}>
              You are about to place an order for <strong>LKR {total.toLocaleString()}</strong>. Our team will contact you shortly to arrange payment and delivery details.
            </p>
            <div className="flex-center" style={{ gap: '16px', justifyContent: 'flex-end' }}>
              <button onClick={() => setShowModal(false)} className="btn-outline">Cancel</button>
              <button onClick={placeOrder} className="btn-gold">Confirm Purchase</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}