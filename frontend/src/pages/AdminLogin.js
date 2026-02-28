import React, { useState, useEffect, useContext, useRef } from 'react';
import axios from 'axios';
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function AdminLogin() {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const passwordRef = useRef();

  useEffect(() => {
    passwordRef.current && passwordRef.current.focus();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/auth/admin-login', { username, password });
      login(res.data);
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.error || 'Admin login failed. Please check your credentials.');
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #334155 100%)',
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
      {/* Floating particles */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: '2px',
              height: '2px',
              background: '#FCD34D',
              borderRadius: '50%',
              opacity: 0.7,
              animation: `float ${2 + Math.random() * 3}s ease-in-out infinite`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>
      <div
        style={{
          maxWidth: 400,
          width: '90%',
          margin: '60px auto',
          padding: '40px',
          borderRadius: 24,
          background: 'rgba(15, 23, 42, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(139,92,246,0.2)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(252,211,77,0.1)',
          position: 'relative',
          zIndex: 1,
          transform: 'translateY(20px)',
          opacity: 0,
          animation: 'slideUp 0.8s ease-out forwards',
          animationDelay: '0.2s',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: 'linear-gradient(90deg, #FCD34D, #EC4899, #FCD34D, #8B5CF6)',
            backgroundSize: '300% 100%',
            animation: 'shine 2s linear infinite',
          }}
        />
        <h2
          style={{
            color: '#FCD34D',
            marginBottom: 25,
            textAlign: 'center',
            fontSize: '28px',
            fontWeight: '700',
            letterSpacing: '1px',
            transition: 'color 0.3s ease',
            textShadow: '0 0 15px rgba(252, 211, 77, 0.5)',
            animation: 'glow 2s infinite alternate',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#EC4899')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#FCD34D')}
        >
          Jewelora Admin Portal
        </h2>
        <form onSubmit={handleSubmit}>
          <div
            style={{
              position: 'relative',
              marginBottom: 20,
            }}
          >
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={e => setUsername(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '16px 20px 16px 48px',
                borderRadius: 16,
                border: '1px solid rgba(139,92,246,0.3)',
                background: 'rgba(30, 41, 59, 0.8)',
                color: '#F1F5F9',
                fontSize: 16,
                fontWeight: '500',
                boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.3)',
                outline: 'none',
                transition: 'all 0.4s ease',
                position: 'relative',
                zIndex: 1,
                backdropFilter: 'blur(10px)',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#FCD34D';
                e.target.style.boxShadow = '0 0 0 4px rgba(252,211,77,0.1), inset 0 2px 8px rgba(0,0,0,0.3)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'rgba(139,92,246,0.3)';
                e.target.style.boxShadow = 'inset 0 2px 8px rgba(0,0,0,0.3)';
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 16,
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#9CA3AF',
                fontSize: 18,
                zIndex: 2,
                transition: 'color 0.3s ease',
              }}
            >
              👑
            </div>
          </div>
          <div
            style={{
              position: 'relative',
              marginBottom: 20,
            }}
          >
            <input
              ref={passwordRef}
              type="password"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '16px 20px 16px 48px',
                borderRadius: 16,
                border: '1px solid rgba(139,92,246,0.3)',
                background: 'rgba(30, 41, 59, 0.8)',
                color: '#F1F5F9',
                fontSize: 16,
                fontWeight: '500',
                boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.3)',
                outline: 'none',
                transition: 'all 0.4s ease',
                position: 'relative',
                zIndex: 1,
                backdropFilter: 'blur(10px)',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#FCD34D';
                e.target.style.boxShadow = '0 0 0 4px rgba(252,211,77,0.1), inset 0 2px 8px rgba(0,0,0,0.3)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'rgba(139,92,246,0.3)';
                e.target.style.boxShadow = 'inset 0 2px 8px rgba(0,0,0,0.3)';
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 16,
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#9CA3AF',
                fontSize: 18,
                zIndex: 2,
                transition: 'color 0.3s ease',
              }}
            >
              🔑
            </div>
          </div>
          <button
            type="submit"
            style={{
              width: '100%',
              padding: 16,
              background: 'linear-gradient(45deg, #8B5CF6, #EC4899)',
              color: '#F1F5F9',
              border: 'none',
              borderRadius: 16,
              cursor: 'pointer',
              fontSize: 16,
              fontWeight: '600',
              letterSpacing: '1px',
              transition: 'all 0.4s ease',
              boxShadow: '0 8px 25px rgba(139,92,246,0.5)',
              position: 'relative',
              overflow: 'hidden',
              textTransform: 'uppercase',
              minHeight: '48px',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'linear-gradient(45deg, #EC4899, #FCD34D)';
              e.currentTarget.style.transform = 'scale(1.05) translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 12px 35px rgba(139,92,246,0.7)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'linear-gradient(45deg, #8B5CF6, #EC4899)';
              e.currentTarget.style.transform = 'scale(1) translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(139,92,246,0.5)';
            }}
          >
            Enter Admin Realm
            <span
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'linear-gradient(90deg, transparent, rgba(252,211,77,0.25), transparent)',
                transition: 'transform 0.6s ease',
                transform: 'translateX(-100%)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateX(100%)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateX(-100%)')}
            />
          </button>
        </form>
        {error && (
          <p
            style={{
              color: '#F87171',
              marginTop: 20,
              textAlign: 'center',
              fontSize: 14,
              padding: '12px 20px',
              background: 'rgba(248,113,113,0.1)',
              borderRadius: 12,
              borderLeft: '4px solid #F87171',
              opacity: 0,
              animation: 'fadeInError 0.5s ease-in forwards',
              boxShadow: '0 4px 15px rgba(248,113,113,0.2)',
            }}
          >
            {error}
          </p>
        )}
        <p
          style={{
            marginTop: 20,
            textAlign: 'center',
            color: '#9CA3AF',
            fontSize: 14,
            transform: 'translateY(10px)',
            opacity: 0,
            animation: 'slideUp 0.8s ease-out forwards',
            animationDelay: '0.4s',
          }}
        >
          User access?{' '}
          <Link
            to="/login"
            style={{
              color: '#FCD34D',
              textDecoration: 'none',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              position: 'relative',
            }}
            onMouseEnter={(e) => {
              e.target.style.color = '#EC4899';
              e.target.style.textShadow = '0 0 10px rgba(236,72,153,0.5)';
            }}
            onMouseLeave={(e) => {
              e.target.style.color = '#FCD34D';
              e.target.style.textShadow = 'none';
            }}
          >
            User Login
          </Link>
        </p>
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
          @keyframes shine {
            0% { background-position: 200% 0; }
            100% { background-position: -200% 0; }
          }
          @keyframes glow {
            from { text-shadow: 0 0 10px rgba(252,211,77,0.5); }
            to { text-shadow: 0 0 20px rgba(252,211,77,0.8), 0 0 30px rgba(236,72,153,0.6); }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.7; }
            50% { transform: translateY(-10px) rotate(180deg); opacity: 1; }
          }
          @media (max-width: 768px) {
            div[style*="maxWidth: 400"] { margin: 20px auto; padding: 30px 20px; width: 95%; }
            input[style*="padding: '16px 20px 16px 48px'"] { padding: 14px 16px 14px 44px; fontSize: 16px; }
            button[style*="minHeight: '48px'"] { minHeight: 44px; }
          }
        `}
      </style>
    </div>
  );
}