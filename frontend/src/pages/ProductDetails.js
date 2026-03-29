import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const { user, token, login } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/products/${id}`);
        if (!res.data) {
          setError('Product not found');
          return;
        }
        setProduct(res.data);
      } catch (err) {
        console.error('Error fetching product:', err);
        setError(err.response?.data?.error || 'Error fetching product details.');
      }
    };
    fetchProduct();
  }, [id]);

  const addToCart = async () => {
    if (!user) {
      setMessage('Please login to add to cart');
      setTimeout(() => navigate('/login'), 1500);
      return;
    }
    if (quantity < 1 || quantity > 10) {
      setMessage('Quantity must be between 1 and 10');
      return;
    }
    if (product.soldOut) {
      setMessage('This item is sold out');
      return;
    }
    try {
      let cart = user.cart || [];
      const existing = cart.find((item) => item.product._id === product._id);
      if (existing) {
        existing.quantity += quantity;
      } else {
        cart.push({ product: product._id, quantity });
      }
      const res = await axios.put(
        'http://localhost:5000/api/profile/cart',
        { cart },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage('Added to cart! ✨');
      login({ user: { ...user, cart: res.data.cart }, token });
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.error || 'Error adding to cart');
    }
  };

  const buyNow = async () => {
    if (!user) {
      setMessage('Please login to buy');
      setTimeout(() => navigate('/login'), 1500);
      return;
    }
    if (quantity < 1 || quantity > 10) {
      setMessage('Quantity must be between 1 and 10');
      return;
    }
    if (product.soldOut) {
      setMessage('This item is sold out');
      return;
    }
    try {
      let cart = user.cart || [];
      const existing = cart.find((item) => item.product._id === product._id);
      if (!existing) {
        cart.push({ product: product._id, quantity });
        await axios.put('http://localhost:5000/api/profile/cart', { cart }, {
          headers: { Authorization: `Bearer ${token}` },
        });
        login({ user: { ...user, cart }, token });
      }
      navigate('/cart');
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.error || 'Error buying product');
    }
  };

  if (error) {
    return (
      <div className="container flex-center" style={{ minHeight: '60vh', flexDirection: 'column' }}>
        <div style={{ padding: '30px', background: 'rgba(248, 113, 113, 0.1)', border: '1px solid #F87171', color: '#F87171', borderRadius: '8px', fontSize: '18px' }}>
          {error}
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container flex-center" style={{ minHeight: '60vh' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  const images = product.images && product.images.length > 0 ? product.images : [null];

  return (
    <div className="container" style={{ padding: '60px 5%', maxWidth: '1200px' }}>

      {message && (
        <div className="glass-panel animate-fade-up" style={{ padding: '16px 24px', borderRadius: '4px', marginBottom: '30px', borderLeft: message.includes('Added') ? '4px solid var(--accent-gold)' : '4px solid #F87171', position: 'fixed', top: '100px', right: '5%', zIndex: 1100 }}>
          {message}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '60px', alignItems: 'start' }}>
        {/* Images Column */}
        <div className="animate-fade-up">
          <div className="glass-panel" style={{ padding: '10px', borderRadius: '12px', marginBottom: '20px' }}>
            <div style={{ position: 'relative', width: '100%', paddingBottom: '120%', overflow: 'hidden', borderRadius: '8px', background: 'var(--bg-tertiary)' }}>
              {images[currentImageIndex] ? (
                <img
                  src={`http://localhost:5000${images[currentImageIndex]}`}
                  alt={product.name}
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <div className="flex-center" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', color: 'var(--text-secondary)' }}>No Image</div>
              )}
            </div>
          </div>

          {images.length > 1 && (
            <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '10px' }}>
              {images.map((img, i) => (
                <div
                  key={i}
                  onClick={() => setCurrentImageIndex(i)}
                  style={{
                    width: '80px', height: '80px', borderRadius: '8px', overflow: 'hidden', cursor: 'pointer', flexShrink: 0,
                    border: currentImageIndex === i ? '2px solid var(--accent-gold)' : '2px solid transparent',
                    background: 'var(--bg-tertiary)', opacity: currentImageIndex === i ? 1 : 0.6, transition: 'all 0.3s ease'
                  }}
                >
                  {img && <img src={`http://localhost:5000${img}`} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details Column */}
        <div className="animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <h1 className="heading-luxury" style={{ fontSize: '38px', marginBottom: '16px', letterSpacing: '1px' }}>{product.name}</h1>
          <div style={{ fontSize: '24px', fontWeight: '600', color: 'var(--accent-gold)', marginBottom: '30px' }}>
            {product.soldOut ? 'SOLD OUT' : `LKR ${product.price?.toLocaleString()}`}
          </div>

          <div className="glass-panel" style={{ padding: '24px', borderRadius: '8px', marginBottom: '30px' }}>
            <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '15px' }}>
              {product.description || "A masterfully crafted piece displaying timeless elegance and superior artistry."}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <span style={{ fontSize: '12px', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '1px' }}>Material</span>
                <div style={{ fontSize: '15px', fontWeight: '500', marginTop: '4px' }}>{product.material}</div>
              </div>
              <div>
                <span style={{ fontSize: '12px', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '1px' }}>Gemstone</span>
                <div style={{ fontSize: '15px', fontWeight: '500', marginTop: '4px' }}>{product.gemstone}</div>
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <span style={{ fontSize: '12px', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '1px' }}>Stock Status</span>
                <div style={{ fontSize: '15px', fontWeight: '500', marginTop: '4px', color: product.soldOut ? '#F87171' : '#34D399' }}>
                  {product.soldOut ? 'Out of Stock' : 'In Stock'}
                </div>
              </div>
            </div>
          </div>

          {!product.soldOut && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span style={{ fontSize: '14px', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '1px' }}>Quantity</span>
                <div className="flex-center" style={{ border: '1px solid var(--border-light)', borderRadius: '4px', overflow: 'hidden' }}>
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="flex-center" style={{ width: '40px', height: '40px', border: 'none', background: 'var(--bg-tertiary)', color: 'white', cursor: 'pointer', fontSize: '18px' }}>-</button>
                  <div className="flex-center" style={{ width: '50px', height: '40px', background: 'var(--bg-secondary)', fontSize: '16px', fontWeight: '600' }}>{quantity}</div>
                  <button onClick={() => setQuantity(Math.min(10, quantity + 1))} className="flex-center" style={{ width: '40px', height: '40px', border: 'none', background: 'var(--bg-tertiary)', color: 'white', cursor: 'pointer', fontSize: '18px' }}>+</button>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '10px' }}>
                <button onClick={addToCart} className="btn-outline" style={{ padding: '16px', width: '100%' }}>
                  Add to Cart
                </button>
                <button onClick={buyNow} className="btn-gold" style={{ padding: '16px', width: '100%' }}>
                  Buy Now
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}