import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = {};
    if (search) params.search = search;
    if (category) params.category = category;

    setLoading(true);
    axios.get('http://localhost:5000/api/products', { params })
      .then(res => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [search, category]);

  const slides = [
    { img: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a", title: "TIMELESS ELEGANCE" },
    { img: "https://images.unsplash.com/photo-1515562141207-7a88fb9f3382", title: "CRAFTED TO SHINE" },
    { img: "https://images.unsplash.com/photo-1605100802905-0754c5c3f9d2", title: "ETERNAL LUXURY" }
  ];

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh' }}>
      {/* Hero Auto Slider */}
      <div style={{ height: '100vh', overflow: 'hidden', position: 'relative', marginTop: '-104px' }}>
        <div style={{ display: 'flex', width: '300%', height: '100%', animation: 'slideAnim 18s cubic-bezier(0.645, 0.045, 0.355, 1) infinite' }}>
          {slides.map((s, i) => (
            <div key={i} style={{ width: '33.33%', position: 'relative' }}>
              <img src={s.img} alt={s.title} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.4)' }} />
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center', width: '100%' }}>
                <h1 className="heading-luxury animate-fade-up" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', letterSpacing: '8px', textTransform: 'uppercase', color: 'var(--text-primary)', margin: '0 0 40px 0', textShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
                  {s.title}
                </h1>
                <Link to="/custom-order" className="btn-gold animate-fade-up" style={{ animationDelay: '0.3s', padding: '16px 40px', fontSize: '15px' }}>
                  SHOP NOW
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="container" style={{ padding: '80px 5% 120px' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 className="heading-luxury" style={{ fontSize: '32px', letterSpacing: '4px', textTransform: 'uppercase' }}>Signature Collection</h2>
          <div style={{ width: '60px', height: '2px', background: 'var(--accent-gold)', margin: '20px auto 0' }}></div>
        </div>

        {loading ? (
          <div className="flex-center" style={{ minHeight: '300px' }}>
            <div className="spinner"></div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '40px' }}>
            {products.length > 0 ? products.map((p, i) => (
              <Link key={p._id} to={`/product/${p._id}`} style={{ textDecoration: 'none' }}>
                <div className="product-card" style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className="product-img-wrapper">
                    {p.images && p.images[0] ? (
                      <img src={`http://localhost:5000${p.images[0]}`} alt={p.name} className="product-img" />
                    ) : (
                      <div className="product-img flex-center" style={{ background: 'var(--bg-tertiary)' }}>No Image</div>
                    )}
                  </div>
                  <div style={{ padding: '24px', textAlign: 'center' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: '500', marginBottom: '8px', color: 'var(--text-primary)', letterSpacing: '1px' }}>{p.name}</h3>
                    <div style={{ color: 'var(--accent-gold)', fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>LKR {p.price.toLocaleString()}</div>
                    <div className="text-muted" style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>{p.material} • {p.gemstone}</div>
                  </div>
                </div>
              </Link>
            )) : (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '60px', color: 'var(--text-secondary)' }}>
                No products found.
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        @keyframes slideAnim {
          0%, 25% { transform: translateX(0); }
          33.33%, 58% { transform: translateX(-33.33%); }
          66.66%, 91% { transform: translateX(-66.66%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}