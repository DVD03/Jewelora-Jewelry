import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div 
      style={{ 
        textAlign: 'center', 
        marginTop: 60, 
        color: '#F1F5F9', 
        background: 'linear-gradient(135deg, #0F172A, #1E293B, #334155)', 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: '4px',
              height: '4px',
              background: '#FCD34D',
              borderRadius: '50%',
              opacity: 0.5,
              animation: `float ${2 + i}s ease-in-out infinite`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>
      <div style={{ zIndex: 1, maxWidth: 500, padding: 40, background: 'rgba(15,23,42,0.95)', borderRadius: 24, boxShadow: '0 20px 60px rgba(0,0,0,0.5)', border: '1px solid rgba(139,92,246,0.2)', backdropFilter: 'blur(20px)' }}>
        <h2 style={{ color: '#FCD34D', fontSize: '4rem', fontWeight: '900', marginBottom: 20, textShadow: '0 0 20px rgba(252,211,77,0.5)', animation: 'glow 2s infinite alternate' }}>404</h2>
        <p style={{ fontSize: '1.5rem', color: '#E5E7EB', marginBottom: 30 }}>Lost in the sparkle? This page doesn't exist.</p>
        <Link
          to="/"
          style={{
            display: 'inline-block',
            padding: '12px 30px',
            background: 'linear-gradient(45deg, #8B5CF6, #EC4899)',
            color: '#F1F5F9',
            textDecoration: 'none',
            borderRadius: 16,
            fontWeight: '700',
            transition: 'all 0.3s ease',
            boxShadow: '0 8px 25px rgba(139,92,246,0.5)',
            minHeight: '48px',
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
          Back to Collection
        </Link>
      </div>
      <style>{`
        @keyframes glow {
          from { text-shadow: 0 0 10px rgba(252,211,77,0.5); }
          to { text-shadow: 0 0 20px rgba(252,211,77,0.8), 0 0 30px rgba(139,92,246,0.6); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.5; }
          50% { transform: translateY(-15px) rotate(180deg); opacity: 1; }
        }
        @media (max-width: 768px) {
          h2[style*="fontSize: '4rem'"] { fontSize: 3rem; }
          p[style*="fontSize: '1.5rem'"] { fontSize: 1.2rem; }
        }
      `}</style>
    </div>
  );
}