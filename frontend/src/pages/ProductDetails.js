import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0); // For carousel
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const { user, token, login } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/products/${id}`);
        const found = res.data;
        if (!found) {
          setError('Product not found');
          return;
        }
        setProduct(found);
      } catch (err) {
        console.error('Error fetching product:', err);
        setError(err.response?.data?.error || 'Error fetching product details.');
      }
    };

    fetchProduct();
  }, [id]);

  // Carousel Navigation
  const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % (product?.images?.length || 1));
  const prevImage = () => setCurrentImageIndex((prev) => (prev - 1 + (product?.images?.length || 1)) % (product?.images?.length || 1));
  const goToImage = (index) => setCurrentImageIndex(index);

  const addToCart = async () => {
    if (!user) {
      setMessage('Please login to add to cart');
      setTimeout(() => navigate('/login'), 1500);
      return;
    }
    if (quantity < 1 || quantity > 10) { // Validation: Max 10 qty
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
      const updatedUser = { ...user, cart: res.data.cart };
      login({ user: updatedUser, token });
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error('Error adding to cart:', err);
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
        const updatedUser = { ...user, cart };
        login({ user: updatedUser, token });
      }
      navigate('/cart');
    } catch (err) {
      console.error('Error buying product:', err);
      setMessage(err.response?.data?.error || 'Error buying product');
    }
  };

  if (error) {
    return (
      <div style={{ textAlign: 'center', marginTop: 40, color: '#F87171', fontSize: '1.5rem', animation: 'elegantFade 0.5s ease-out' }}>
        {error}
      </div>
    );
  }

  if (!product) {
    return (
      <div style={{ textAlign: 'center', marginTop: 40, color: '#E5E7EB', fontSize: '1.5rem', animation: 'elegantFade 0.5s ease-out' }}>
        Loading luxury details...
      </div>
    );
  }

  const totalPrice = product.price * quantity;

  return (
    <div
      style={{
        maxWidth: 1200,
        margin: '40px auto',
        padding: 40,
        fontFamily: "'Poppins', sans-serif",
        background: 'linear-gradient(135deg, rgba(15,23,42,0.95), rgba(30,41,59,0.95))',
        borderRadius: 24,
        boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(139,92,246,0.1)',
        border: '1px solid rgba(139,92,246,0.2)',
        backdropFilter: 'blur(20px)',
        color: '#F1F5F9',
        position: 'relative',
        overflow: 'hidden',
        animation: 'elegantFade 0.8s ease-out',
      }}
    >
      {/* Luxury Background Sparkle */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: '2px',
              height: '2px',
              background: '#FCD34D',
              borderRadius: '50%',
              opacity: 0.8,
              animation: `sparkle ${2 + i * 0.5}s ease-in-out infinite`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.1}s`,
            }}
          />
        ))}
      </div>

      <h1 
        style={{ 
          color: '#FCD34D', 
          marginBottom: 30, 
          fontSize: '3rem', 
          textAlign: 'center', 
          fontWeight: '800', 
          letterSpacing: '2px',
          textShadow: '0 0 20px rgba(252,211,77,0.6)',
          animation: 'luxuryGlow 3s infinite alternate',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {product.name}
      </h1>

      {product.soldOut && (
        <div 
          style={{
            position: 'absolute',
            top: 20,
            right: 20,
            background: 'linear-gradient(45deg, #EF4444, #F87171)',
            color: '#F1F5F9',
            padding: '10px 20px',
            borderRadius: 30,
            fontWeight: '700',
            fontSize: '14px',
            boxShadow: '0 0 15px rgba(239,68,68,0.5)',
            animation: 'pulse 2s infinite',
            zIndex: 1,
          }}
        >
          Sold Out ✨
        </div>
      )}

      <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
        {/* Image Carousel */}
        <div style={{ flex: 1, minWidth: 300, maxWidth: 500 }}>
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: 400,
              borderRadius: 20,
              overflow: 'hidden',
              boxShadow: '0 15px 40px rgba(0,0,0,0.3), inset 0 0 20px rgba(252,211,77,0.1)',
              animation: 'gemSlide 0.6s ease-out',
            }}
          >
            {product.images && product.images.length > 0 ? (
              <>
                <img
                  src={`http://localhost:5000${product.images[currentImageIndex]}`}
                  alt={`${product.name} - Image ${currentImageIndex + 1}`}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                  onClick={nextImage} // Click to next
                />
                {/* Carousel Indicators */}
                {product.images.length > 1 && (
                  <div style={{ position: 'absolute', bottom: 15, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 8 }}>
                    {product.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => goToImage(index)}
                        style={{
                          width: 12,
                          height: 12,
                          borderRadius: '50%',
                          background: index === currentImageIndex ? '#FCD34D' : 'rgba(252,211,77,0.3)',
                          border: 'none',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          boxShadow: index === currentImageIndex ? '0 0 10px rgba(252,211,77,0.8)' : 'none',
                        }}
                      />
                    ))}
                  </div>
                )}
                {/* Navigation Arrows */}
                {product.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      style={{
                        position: 'absolute',
                        top: '50%',
                        left: 10,
                        transform: 'translateY(-50%)',
                        background: 'rgba(139,92,246,0.7)',
                        color: '#F1F5F9',
                        border: 'none',
                        borderRadius: '50%',
                        width: 40,
                        height: 40,
                        cursor: 'pointer',
                        fontSize: '18px',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 4px 15px rgba(139,92,246,0.3)',
                      }}
                      onMouseEnter={(e) => (e.target.style.background = 'rgba(139,92,246,0.9)')}
                      onMouseLeave={(e) => (e.target.style.background = 'rgba(139,92,246,0.7)')}
                    >
                      ‹
                    </button>
                    <button
                      onClick={nextImage}
                      style={{
                        position: 'absolute',
                        top: '50%',
                        right: 10,
                        transform: 'translateY(-50%)',
                        background: 'rgba(139,92,246,0.7)',
                        color: '#F1F5F9',
                        border: 'none',
                        borderRadius: '50%',
                        width: 40,
                        height: 40,
                        cursor: 'pointer',
                        fontSize: '18px',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 4px 15px rgba(139,92,246,0.3)',
                      }}
                      onMouseEnter={(e) => (e.target.style.background = 'rgba(139,92,246,0.9)')}
                      onMouseLeave={(e) => (e.target.style.background = 'rgba(139,92,246,0.7)')}
                    >
                      ›
                    </button>
                  </>
                )}
              </>
            ) : (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(236,72,153,0.2))',
                  borderRadius: 20,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '18px',
                  color: '#E5E7EB',
                  boxShadow: 'inset 0 0 20px rgba(139,92,246,0.1)',
                  animation: 'luxuryGlow 2s infinite alternate',
                }}
              >
                ✨ Envision the Elegance ✨
              </div>
            )}
          </div>
          {/* Thumbnails */}
          {product.images && product.images.length > 1 && (
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 15, overflowX: 'auto', padding: '10px 0' }}>
              {product.images.map((img, index) => (
                <img
                  key={index}
                  src={`http://localhost:5000${img}`}
                  alt={`${product.name} - Thumbnail ${index + 1}`}
                  loading="lazy"
                  style={{
                    width: 60,
                    height: 60,
                    objectFit: 'cover',
                    borderRadius: 8,
                    cursor: 'pointer',
                    opacity: index === currentImageIndex ? 1 : 0.5,
                    transition: 'all 0.3s ease',
                    boxShadow: index === currentImageIndex ? '0 0 10px rgba(252,211,77,0.8)' : 'none',
                    border: index === currentImageIndex ? '2px solid #FCD34D' : 'none',
                  }}
                  onClick={() => goToImage(index)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div style={{ flex: 1, minWidth: 300, padding: '20px 0', zIndex: 1 }}>
          <div style={{ margin: '15px 0', color: '#E5E7EB', fontSize: '16px', lineHeight: 1.6 }}>
            <span style={{ color: '#FCD34D', fontWeight: '600' }}>Category:</span> {product.category}
          </div>
          <div style={{ margin: '15px 0', color: '#E5E7EB', fontSize: '16px', lineHeight: 1.6 }}>
            <span style={{ color: '#FCD34D', fontWeight: '600' }}>Material:</span> {product.material}
          </div>
          <div style={{ margin: '15px 0', color: '#E5E7EB', fontSize: '16px', lineHeight: 1.6 }}>
            <span style={{ color: '#FCD34D', fontWeight: '600' }}>Gemstone:</span> {product.gemstone}
          </div>
          <div style={{ margin: '20px 0', fontSize: '24px', color: '#EC4899', fontWeight: '800', textShadow: '0 0 10px rgba(236,72,153,0.5)' }}>
            ${product.price}
            {quantity > 1 && (
              <span style={{ fontSize: '18px', color: '#E5E7EB', marginLeft: 10 }}>
                (Total: ${totalPrice})
              </span>
            )}
          </div>
          <div style={{ margin: '20px 0', color: '#E5E7EB', fontSize: '16px', lineHeight: 1.7, textAlign: 'justify' }}>
            {product.description || 'A timeless piece crafted with unparalleled elegance and sparkle.'}
          </div>
          <div style={{ margin: '20px 0', display: 'flex', alignItems: 'center', gap: 15 }}>
            <label style={{ fontWeight: '600', color: '#FCD34D', minWidth: 80, fontSize: '16px' }}>Quantity:</label>
            <input
              type="number"
              min="1"
              max="10"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Math.min(10, Number(e.target.value))))} // Validation
              style={{
                padding: 12,
                borderRadius: 12,
                border: '1px solid rgba(139,92,246,0.3)',
                width: '80px',
                fontSize: '16px',
                background: 'rgba(30,41,59,0.8)',
                color: '#F1F5F9',
                transition: 'all 0.3s ease',
                backdropFilter: 'blur(10px)',
                minHeight: '44px',
                textAlign: 'center',
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = '#FCD34D')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(139,92,246,0.3)')}
            />
          </div>
          <div style={{ marginTop: 30, display: 'flex', gap: 15, flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              onClick={addToCart}
              disabled={product.soldOut || quantity < 1}
              style={{
                padding: '16px 32px',
                background: product.soldOut ? 'rgba(75,85,99,0.5)' : 'linear-gradient(135deg, #8B5CF6, #EC4899)',
                color: '#F1F5F9',
                border: 'none',
                borderRadius: 20,
                fontSize: '16px',
                cursor: product.soldOut ? 'not-allowed' : 'pointer',
                transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                boxShadow: product.soldOut ? 'none' : '0 8px 25px rgba(139,92,246,0.4)',
                minHeight: '48px',
                fontWeight: '700',
                letterSpacing: '1px',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={(e) => {
                if (!product.soldOut) {
                  e.currentTarget.style.background = 'linear-gradient(135deg, #EC4899, #FCD34D)';
                  e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)';
                  e.currentTarget.style.boxShadow = '0 12px 35px rgba(139,92,246,0.6)';
                }
              }}
              onMouseLeave={(e) => {
                if (!product.soldOut) {
                  e.currentTarget.style.background = 'linear-gradient(135deg, #8B5CF6, #EC4899)';
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(139,92,246,0.4)';
                }
              }}
            >
              Add to Cart ✨
            </button>
            <button
              onClick={buyNow}
              disabled={product.soldOut || quantity < 1}
              style={{
                padding: '16px 32px',
                background: product.soldOut ? 'rgba(75,85,99,0.5)' : 'linear-gradient(135deg, #FCD34D, #EC4899)',
                color: '#1E293B',
                border: 'none',
                borderRadius: 20,
                fontSize: '16px',
                cursor: product.soldOut ? 'not-allowed' : 'pointer',
                transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                boxShadow: product.soldOut ? 'none' : '0 8px 25px rgba(252,211,77,0.4)',
                minHeight: '48px',
                fontWeight: '700',
                letterSpacing: '1px',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={(e) => {
                if (!product.soldOut) {
                  e.currentTarget.style.background = 'linear-gradient(135deg, #EC4899, #8B5CF6)';
                  e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)';
                  e.currentTarget.style.boxShadow = '0 12px 35px rgba(252,211,77,0.6)';
                }
              }}
              onMouseLeave={(e) => {
                if (!product.soldOut) {
                  e.currentTarget.style.background = 'linear-gradient(135deg, #FCD34D, #EC4899)';
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(252,211,77,0.4)';
                }
              }}
            >
              Buy Now 💎
            </button>
          </div>
          {message && (
            <div
              style={{
                color: message.includes('Added') ? '#FCD34D' : message.includes('login') ? '#FBBF24' : '#F87171',
                marginTop: 20,
                fontSize: '15px',
                textAlign: 'center',
                padding: '12px 20px',
                background: message.includes('Added') ? 'rgba(252,211,77,0.1)' : message.includes('login') ? 'rgba(251,191,36,0.1)' : 'rgba(248,113,113,0.1)',
                borderRadius: 12,
                border: `1px solid ${message.includes('Added') ? 'rgba(252,211,77,0.3)' : message.includes('login') ? 'rgba(251,191,36,0.3)' : 'rgba(248,113,113,0.3)'}`,
                animation: 'elegantFade 0.5s ease-out',
                boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
              }}
            >
              {message}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes luxuryGlow {
          0% { text-shadow: 0 0 10px rgba(252,211,77,0.5), 0 0 20px rgba(139,92,246,0.3); }
          100% { text-shadow: 0 0 20px rgba(252,211,77,0.8), 0 0 30px rgba(139,92,246,0.5); }
        }
        @keyframes gemSlide {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes sparkle {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.8; }
          50% { transform: translateY(-5px) scale(1.2); opacity: 1; box-shadow: 0 0 10px #FCD34D; }
        }
        @keyframes elegantFade {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 768px) {
          div[style*="display: 'flex', gap: 40"] { flex-direction: column; gap: 20px; }
          img[style*="height: 400"] { height: 300px; }
          button { width: 100%; margin-bottom: 10px; min-height: 48px; }
        }
      `}</style>
    </div>
  );
}