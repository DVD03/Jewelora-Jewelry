import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../contexts/AuthContext';

export default function CustomOrder() {
  const [formData, setFormData] = useState({
    designDescription: '',
    materials: '',
    budget: '',
  });
  const [images, setImages] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const { token } = useContext(AuthContext);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImages(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.designDescription || !formData.materials || !formData.budget) {
      setMessage('Please fill all fields');
      return;
    }
    setLoading(true);
    const submitData = new FormData();
    submitData.append('designDescription', formData.designDescription);
    submitData.append('materials', formData.materials);
    submitData.append('budget', formData.budget);
    images.forEach((image) => submitData.append('images', image));

    try {
      await axios.post('http://localhost:5000/api/custom-orders', submitData, {
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' },
      });
      setMessage('Custom order submitted successfully! We\'ll contact you soon.');
      setFormData({ designDescription: '', materials: '', budget: '' });
      setImages([]);
    } catch (err) {
      setMessage(err.response?.data?.error || 'Error submitting custom order');
    } finally {
      setLoading(false);
    }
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
        fontFamily: "'Poppins', sans-serif",
        color: '#F1F5F9',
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
      {/* Particles */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: '3px',
              height: '3px',
              background: '#FCD34D',
              borderRadius: '50%',
              opacity: 0.8,
              animation: `float ${3 + i}s ease-in-out infinite`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
      </div>
      <div
        style={{
          maxWidth: 600,
          margin: '0 auto',
          padding: 40,
          background: 'rgba(15, 23, 42, 0.95)',
          borderRadius: 24,
          boxShadow: '0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(252,211,77,0.1)',
          border: '1px solid rgba(139,92,246,0.2)',
          backdropFilter: 'blur(20px)',
          transform: 'translateY(20px)',
          opacity: 0,
          animation: 'slideUp 0.8s ease-out forwards',
        }}
      >
        <h2
          style={{
            color: '#FCD34D',
            marginBottom: 25,
            textAlign: 'center',
            fontSize: '32px',
            fontWeight: '800',
            letterSpacing: '1px',
            transition: 'color 0.3s ease',
            textShadow: '0 0 15px rgba(252, 211, 77, 0.5)',
            animation: 'glow 2s infinite alternate',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#EC4899')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#FCD34D')}
        >
          Craft Your Dream Piece
        </h2>
        <form onSubmit={handleSubmit}>
          <textarea
            name="designDescription"
            placeholder="Describe your vision (e.g., A violet sapphire necklace with gold accents)"
            value={formData.designDescription}
            onChange={handleChange}
            required
            style={{
              width: '100%',
              marginBottom: 20,
              padding: 16,
              borderRadius: 16,
              border: '1px solid rgba(139,92,246,0.3)',
              fontSize: '15px',
              minHeight: 120,
              transition: 'all 0.3s ease',
              boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.3)',
              background: 'rgba(30, 41, 59, 0.8)',
              color: '#F1F5F9',
              backdropFilter: 'blur(10px)',
              resize: 'vertical',
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = '#FCD34D';
              e.currentTarget.style.boxShadow = '0 0 8px rgba(252,211,77,0.3)';
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = 'rgba(139,92,246,0.3)';
              e.currentTarget.style.boxShadow = 'inset 0 2px 8px rgba(0,0,0,0.3)';
            }}
          />
          <input
            name="materials"
            placeholder="Materials (e.g., Rose Gold with Diamond)"
            value={formData.materials}
            onChange={handleChange}
            required
            style={{
              width: '100%',
              marginBottom: 20,
              padding: 16,
              borderRadius: 16,
              border: '1px solid rgba(139,92,246,0.3)',
              fontSize: '15px',
              transition: 'all 0.3s ease',
              boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.3)',
              background: 'rgba(30, 41, 59, 0.8)',
              color: '#F1F5F9',
              backdropFilter: 'blur(10px)',
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = '#FCD34D';
              e.currentTarget.style.boxShadow = '0 0 8px rgba(252,211,77,0.3)';
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = 'rgba(139,92,246,0.3)';
              e.currentTarget.style.boxShadow = 'inset 0 2px 8px rgba(0,0,0,0.3)';
            }}
          />
          <input
            name="budget"
            type="number"
            placeholder="Budget ($)"
            value={formData.budget}
            onChange={handleChange}
            required
            step="0.01"
            style={{
              width: '100%',
              marginBottom: 20,
              padding: 16,
              borderRadius: 16,
              border: '1px solid rgba(139,92,246,0.3)',
              fontSize: '15px',
              transition: 'all 0.3s ease',
              boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.3)',
              background: 'rgba(30, 41, 59, 0.8)',
              color: '#F1F5F9',
              backdropFilter: 'blur(10px)',
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = '#FCD34D';
              e.currentTarget.style.boxShadow = '0 0 8px rgba(252,211,77,0.3)';
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = 'rgba(139,92,246,0.3)';
              e.currentTarget.style.boxShadow = 'inset 0 2px 8px rgba(0,0,0,0.3)';
            }}
          />
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageChange}
            style={{
              width: '100%',
              marginBottom: 20,
              padding: 16,
              borderRadius: 16,
              border: '1px solid rgba(139,92,246,0.3)',
              fontSize: '15px',
              background: 'rgba(30, 41, 59, 0.8)',
              color: '#F1F5F9',
              backdropFilter: 'blur(10px)',
            }}
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: 16,
              background: loading ? 'rgba(75,85,99,0.5)' : 'linear-gradient(45deg, #8B5CF6, #EC4899)',
              color: '#F1F5F9',
              border: 'none',
              borderRadius: 16,
              cursor: loading ? 'not-allowed' : 'pointer',
              fontSize: '16px',
              fontWeight: '700',
              transition: 'all 0.3s ease',
              boxShadow: '0 8px 25px rgba(139,92,246,0.5)',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              minHeight: '48px',
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.currentTarget.style.background = 'linear-gradient(45deg, #EC4899, #FCD34D)';
                e.currentTarget.style.transform = 'scale(1.05)';
              }
            }}
            onMouseLeave={(e) => {
              if (!loading) {
                e.currentTarget.style.background = 'linear-gradient(45deg, #8B5CF6, #EC4899)';
                e.currentTarget.style.transform = 'scale(1)';
              }
            }}
          >
            {loading ? 'Crafting Magic...' : 'Enchant Your Order'}
          </button>
        </form>
        {message && (
          <p
            style={{
              marginTop: 20,
              textAlign: 'center',
              color: message.includes('success') ? '#FCD34D' : '#F87171',
              fontSize: '16px',
              padding: '12px 20px',
              background: message.includes('success') ? 'rgba(252,211,77,0.1)' : 'rgba(248,113,113,0.1)',
              borderRadius: 12,
              border: `1px solid ${message.includes('success') ? 'rgba(252,211,77,0.3)' : 'rgba(248,113,113,0.3)'}`,
              animation: 'fadeIn 0.5s ease-out',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
            }}
          >
            {message}
          </p>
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
          @keyframes glow {
            from { text-shadow: 0 0 10px rgba(252,211,77,0.5); }
            to { text-shadow: 0 0 20px rgba(252,211,77,0.8), 0 0 30px rgba(139,92,246,0.6); }
          }
          @keyframes pulse {
            0% { opacity: 0.15; }
            50% { opacity: 0.3; }
            100% { opacity: 0.15; }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.8; }
            50% { transform: translateY(-15px) rotate(180deg); opacity: 1; }
          }
          @media (max-width: 768px) {
            div[style*="maxWidth: 600"] { padding: 30px 15px; width: 95%; }
            textarea, input { padding: 14px; fontSize: 16px; }
            button[style*="minHeight: '48px'"] { minHeight: 44px; }
          }
        `}
      </style>
    </div>
  );
}