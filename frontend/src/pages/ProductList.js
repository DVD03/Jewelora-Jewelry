import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const categories = [
  '',
  'Necklaces',
  'Earrings',
  'Rings',
  'Bracelets',
  'Pendants',
  'Watches',
  'Custom Designs',
];

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [error, setError] = useState('');
  const debounceTimeout = useRef();

  useEffect(() => {
    fetchProducts();
  }, [search, category]);

  const fetchProducts = async () => {
    try {
      const params = {};
      if (search) params.search = search;
      if (category) params.category = category;
      const res = await axios.get('http://localhost:5000/api/products', { params });
      setProducts(res.data);
      setError('');
    } catch (err) {
      setError('Error fetching products.');
      setProducts([]);
    }
  };

  const handleSearchInput = (e) => {
    setSearchInput(e.target.value);
    if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
    debounceTimeout.current = setTimeout(() => {
      setSearch(e.target.value);
    }, 400);
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') {
      setSearch(searchInput);
    }
  };

  const handleSearchButton = () => {
    setSearch(searchInput);
  };

  return (
    <div 
      style={{ 
        maxWidth: 1400, 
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
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: '4px',
              height: '4px',
              background: '#FCD34D',
              borderRadius: '50%',
              opacity: 0.7,
              animation: `float ${3 + i * 0.5}s ease-in-out infinite`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>
      <h2 
        style={{ 
          color: '#FCD34D', 
          marginBottom: 30, 
          textAlign: 'center', 
          fontSize: '3rem', 
          textShadow: '0 0 20px rgba(252,211,77,0.5)', 
          animation: 'glow 2s infinite alternate' 
        }}
      >
        ✨ Jewelora Collection ✨
      </h2>
      <div 
        style={{ 
          display: 'flex', 
          gap: 15, 
          marginBottom: 40, 
          alignItems: 'center', 
          flexWrap: 'wrap',
          justifyContent: 'center',
          background: 'rgba(30,41,59,0.8)',
          padding: 20,
          borderRadius: 20,
          border: '1px solid rgba(139,92,246,0.2)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <input
          type="text"
          placeholder="Search for sparkle..."
          value={searchInput}
          onChange={handleSearchInput}
          onKeyDown={handleSearchKeyDown}
          style={{ 
            flex: 1, 
            minWidth: 200, 
            padding: 16, 
            borderRadius: 12, 
            border: '1px solid rgba(139,92,246,0.3)',
            background: 'rgba(15,23,42,0.8)',
            color: '#F1F5F9',
            fontSize: '16px',
            backdropFilter: 'blur(10px)',
            minHeight: '44px',
          }}
        />
        <button
          onClick={handleSearchButton}
          style={{ 
            padding: '16px 24px', 
            background: 'linear-gradient(45deg, #8B5CF6, #EC4899)', 
            color: '#F1F5F9', 
            border: 'none', 
            borderRadius: 12, 
            cursor: 'pointer', 
            transition: 'all 0.3s ease',
            minHeight: '44px',
            fontWeight: '600',
            boxShadow: '0 4px 15px rgba(139,92,246,0.4)',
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
          🔍 Search
        </button>
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          style={{ 
            padding: 16, 
            borderRadius: 12, 
            border: '1px solid rgba(139,92,246,0.3)',
            background: 'rgba(15,23,42,0.8)',
            color: '#F1F5F9',
            fontSize: '16px',
            minWidth: 150,
            minHeight: '44px',
            backdropFilter: 'blur(10px)',
          }}
        >
          {categories.map(cat => (
            <option key={cat} value={cat} style={{ background: 'rgba(30,41,59,0.8)', color: '#1E293B' }}>
              {cat || 'All Categories'}
            </option>
          ))}
        </select>
      </div>
      {error && (
        <p style={{ color: '#F87171', marginBottom: 20, textAlign: 'center', padding: '12px 20px', background: 'rgba(248,113,113,0.1)', borderRadius: 12 }}>
          {error}
        </p>
      )}
      {products.length === 0 && !error ? (
        <p style={{ textAlign: 'center', color: '#E5E7EB', fontSize: '1.5rem', animation: 'fadeIn 0.5s ease-out' }}>No treasures found. Refine your search! ✨</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 30 }}>
          {products.map((product, index) => (
            <div
              key={product._id}
              style={{
                border: '1px solid rgba(139,92,246,0.2)',
                borderRadius: 20,
                padding: 20,
                background: 'rgba(30, 41, 59, 0.95)',
                color: '#F1F5F9',
                position: 'relative',
                transition: 'all 0.4s ease',
                boxShadow: '0 8px 25px rgba(0,0,0,0.3)',
                backdropFilter: 'blur(10px)',
                opacity: 0,
                animation: `slideUp 0.8s ease-out forwards`,
                animationDelay: `${0.3 + index * 0.1}s`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.02) rotate(1deg)';
                e.currentTarget.style.boxShadow = '0 12px 35px rgba(139,92,246,0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.3)';
              }}
            >
              {product.soldOut && (
                <span
                  style={{
                    position: 'absolute',
                    top: 15,
                    right: 15,
                    background: 'linear-gradient(45deg, #EF4444, #F87171)',
                    color: '#F1F5F9',
                    padding: '6px 12px',
                    borderRadius: 20,
                    fontWeight: 'bold',
                    fontSize: 12,
                    boxShadow: '0 0 10px rgba(239,68,68,0.5)',
                    animation: 'pulse 2s infinite',
                  }}
                >
                  Sold Out
                </span>
              )}
              {product.images && product.images[0] ? (
                <img
                  src={`http://localhost:5000${product.images[0]}`}
                  alt={product.name}
                  style={{ 
                    width: '100%', 
                    height: 220, 
                    objectFit: 'cover', 
                    borderRadius: 16, 
                    marginBottom: 15, 
                    transition: 'transform 0.4s ease',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
              ) : (
                <div
                  style={{
                    width: '100%',
                    height: 220,
                    background: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(236,72,153,0.2))',
                    borderRadius: 16,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 15,
                    fontSize: '14px',
                    color: '#E5E7EB',
                    boxShadow: 'inset 0 0 20px rgba(139,92,246,0.1)',
                  }}
                >
                  ✨ Hidden Gem ✨
                </div>
              )}
              <h4 style={{ margin: '10px 0', color: '#F1F5F9', fontSize: '1.2rem', fontWeight: '700' }}>{product.name}</h4>
              <p style={{ color: '#E5E7EB', margin: '5px 0', fontSize: '14px' }}>{product.category}</p>
              <p style={{ color: '#E5E7EB', margin: '5px 0', fontSize: '14px' }}>Material: {product.material} | Gem: {product.gemstone}</p>
              <p style={{ fontWeight: '800', color: '#EC4899', margin: '10px 0', fontSize: '1.3rem' }}>${product.price}</p>
              <Link
                to={`/product/${product._id}`}
                style={{
                  display: 'inline-block',
                  width: '100%',
                  padding: '12px',
                  background: 'linear-gradient(45deg, #8B5CF6, #EC4899)',
                  color: '#F1F5F9',
                  textDecoration: 'none',
                  borderRadius: 12,
                  marginTop: 15,
                  transition: 'all 0.3s ease',
                  textAlign: 'center',
                  fontWeight: '600',
                  boxShadow: '0 4px 15px rgba(139,92,246,0.4)',
                  minHeight: '44px',
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'linear-gradient(45deg, #EC4899, #FCD34D)';
                  e.target.style.transform = 'scale(1.02)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'linear-gradient(45deg, #8B5CF6, #EC4899)';
                  e.target.style.transform = 'scale(1)';
                }}
              >
                Discover ✨
              </Link>
            </div>
          ))}
        </div>
      )}
      <style>{`
        @keyframes glow {
          from { text-shadow: 0 0 10px rgba(252,211,77,0.5); }
          to { text-shadow: 0 0 20px rgba(252,211,77,0.8); }
        }
        @keyframes slideUp {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.7; }
          50% { transform: translateY(-15px) rotate(180deg); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @media (max-width: 768px) {
          div[style*="grid-template-columns"] { grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 20px; }
          h2 { fontSize: 2rem; }
          div[style*="flex: 1, minWidth: 200"] { minWidth: 100%; }
          input[style*="minWidth: 200"] { minWidth: 100%; margin-bottom: 10px; }
        }
      `}</style>
    </div>
  );
}