import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

export default function NavBar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: scrolled ? '15px 40px' : '12px 40px',
        background: scrolled
          ? 'linear-gradient(135deg, #8B5CF6, #EC4899, #F59E0B)'
          : 'linear-gradient(135deg, #EC4899, #F59E0B, #D97706)',
        color: '#F1F5F9',
        fontFamily: "'Poppins', sans-serif",
        boxShadow: scrolled ? '0 12px 30px rgba(139, 92, 246, 0.6)' : '0 8px 20px rgba(236, 72, 153, 0.4)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        animation: 'fadeInNav 1.2s ease-in-out',
        transition: 'all 0.5s ease',
        transform: scrolled ? 'scale(1.03)' : 'scale(1)',
        minHeight: scrolled ? '70px' : '65px',
        border: 'none', // Explicitly no border
      }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = scrolled ? '0 15px 35px rgba(139, 92, 246, 0.7)' : '0 10px 25px rgba(236, 72, 153, 0.5)')}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = scrolled ? '0 12px 30px rgba(139, 92, 246, 0.6)' : '0 8px 20px rgba(236, 72, 153, 0.4)')}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
          animation: 'pulse 3.5s infinite ease-in-out',
        }}
      />
      {/* Floating particles */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: '3px',
              height: '3px',
              background: '#FCD34D',
              borderRadius: '50%',
              opacity: 0.7,
              animation: `float ${1.5 + i}s ease-in-out infinite`,
              right: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
      </div>
      <Link
        to="/"
        style={{
          color: '#F1F5F9',
          textDecoration: 'none',
          fontWeight: '900',
          fontSize: scrolled ? '32px' : '30px',
          letterSpacing: '2px',
          position: 'relative',
          zIndex: 1,
          transition: 'all 0.5s ease',
          animation: 'glow 1.8s infinite alternate',
          textShadow: '0 0 10px rgba(252, 211, 77, 0.7)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = '#FCD34D';
          e.currentTarget.style.transform = 'scale(1.08) translateY(-2px)';
          e.currentTarget.style.textShadow = '0 0 20px #FCD34D, 0 0 30px #EC4899';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = '#F1F5F9';
          e.currentTarget.style.transform = 'scale(1) translateY(0)';
          e.currentTarget.style.textShadow = '0 0 10px rgba(252, 211, 77, 0.7)';
        }}
      >
        JEWELORA JEWELRY
        <span
          style={{
            position: 'absolute',
            bottom: -4,
            left: 0,
            width: 0,
            height: '4px',
            background: 'linear-gradient(90deg, #FCD34D, #EC4899)',
            transition: 'width 0.4s ease-in-out',
            borderRadius: '2px',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.width = '100%')}
          onMouseLeave={(e) => (e.currentTarget.style.width = '0')}
        />
      </Link>
      <div
        style={{
          display: 'flex',
          gap: '25px',
          alignItems: 'center',
          position: 'relative',
          zIndex: 1,
          animation: 'slideInRight 0.8s ease-out forwards',
          animationDelay: '0.3s',
          opacity: 0,
        }}
      >
        <Link
          to="/"
          style={{
            color: '#E5E7EB',
            textDecoration: 'none',
            fontSize: '18px',
            fontWeight: '600',
            transition: 'all 0.4s ease',
            position: 'relative',
            padding: '8px 12px',
            borderRadius: '5px',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = '#F1F5F9';
            e.currentTarget.style.background = 'rgba(252, 211, 77, 0.3)';
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 4px 10px rgba(252, 211, 77, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = '#E5E7EB';
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          Home
          <span
            style={{
              position: 'absolute',
              bottom: -2,
              left: 0,
              width: 0,
              height: '2px',
              background: '#FCD34D',
              transition: 'width 0.4s ease',
              borderRadius: '1px',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.width = '100%')}
            onMouseLeave={(e) => (e.currentTarget.style.width = '0')}
          />
        </Link>
        {user && (
          <>
            <Link
              to="/cart"
              style={{
                color: '#E5E7EB',
                textDecoration: 'none',
                fontSize: '18px',
                fontWeight: '600',
                transition: 'all 0.4s ease',
                position: 'relative',
                padding: '8px 12px',
                borderRadius: '5px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#F1F5F9';
                e.currentTarget.style.background = 'rgba(252, 211, 77, 0.3)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 10px rgba(252, 211, 77, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#E5E7EB';
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              Cart
              <span
                style={{
                  position: 'absolute',
                  bottom: -2,
                  left: 0,
                  width: 0,
                  height: '2px',
                  background: '#FCD34D',
                  transition: 'width 0.4s ease',
                  borderRadius: '1px',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.width = '100%')}
                onMouseLeave={(e) => (e.currentTarget.style.width = '0')}
              />
            </Link>
            <Link
              to="/orders"
              style={{
                color: '#E5E7EB',
                textDecoration: 'none',
                fontSize: '18px',
                fontWeight: '600',
                transition: 'all 0.4s ease',
                position: 'relative',
                padding: '8px 12px',
                borderRadius: '5px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#F1F5F9';
                e.currentTarget.style.background = 'rgba(252, 211, 77, 0.3)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 10px rgba(252, 211, 77, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#E5E7EB';
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              My Orders
              <span
                style={{
                  position: 'absolute',
                  bottom: -2,
                  left: 0,
                  width: 0,
                  height: '2px',
                  background: '#FCD34D',
                  transition: 'width 0.4s ease',
                  borderRadius: '1px',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.width = '100%')}
                onMouseLeave={(e) => (e.currentTarget.style.width = '0')}
              />
            </Link>
            <Link
              to="/profile"
              style={{
                color: '#E5E7EB',
                textDecoration: 'none',
                fontSize: '18px',
                fontWeight: '600',
                transition: 'all 0.4s ease',
                position: 'relative',
                padding: '8px 12px',
                borderRadius: '5px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#F1F5F9';
                e.currentTarget.style.background = 'rgba(252, 211, 77, 0.3)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 10px rgba(252, 211, 77, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#E5E7EB';
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              Profile
              <span
                style={{
                  position: 'absolute',
                  bottom: -2,
                  left: 0,
                  width: 0,
                  height: '2px',
                  background: '#FCD34D',
                  transition: 'width 0.4s ease',
                  borderRadius: '1px',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.width = '100%')}
                onMouseLeave={(e) => (e.currentTarget.style.width = '0')}
              />
            </Link>
            {user.role === 'admin' && (
              <Link
                to="/admin"
                style={{
                  color: '#E5E7EB',
                  textDecoration: 'none',
                  fontSize: '18px',
                  fontWeight: '600',
                  transition: 'all 0.4s ease',
                  position: 'relative',
                  padding: '8px 12px',
                  borderRadius: '5px',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#F1F5F9';
                  e.currentTarget.style.background = 'rgba(252, 211, 77, 0.3)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 10px rgba(252, 211, 77, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#E5E7EB';
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                Admin Dashboard
                <span
                  style={{
                    position: 'absolute',
                    bottom: -2,
                    left: 0,
                    width: 0,
                    height: '2px',
                    background: '#FCD34D',
                    transition: 'width 0.4s ease',
                    borderRadius: '1px',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.width = '100%')}
                  onMouseLeave={(e) => (e.currentTarget.style.width = '0')}
                />
              </Link>
            )}
          </>
        )}
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '25px',
          position: 'relative',
          zIndex: 1,
          animation: 'slideInRight 0.8s ease-out forwards',
          animationDelay: '0.5s',
          opacity: 0,
        }}
      >
        {!user && (
          <>
            <Link
              to="/login"
              style={{
                color: '#E5E7EB',
                textDecoration: 'none',
                fontSize: '18px',
                fontWeight: '600',
                transition: 'all 0.4s ease',
                position: 'relative',
                padding: '8px 12px',
                borderRadius: '5px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#F1F5F9';
                e.currentTarget.style.background = 'rgba(252, 211, 77, 0.3)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 10px rgba(252, 211, 77, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#E5E7EB';
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              Login
              <span
                style={{
                  position: 'absolute',
                  bottom: -2,
                  left: 0,
                  width: 0,
                  height: '2px',
                  background: '#FCD34D',
                  transition: 'width 0.4s ease',
                  borderRadius: '1px',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.width = '100%')}
                onMouseLeave={(e) => (e.currentTarget.style.width = '0')}
              />
            </Link>
            <Link
              to="/register"
              style={{
                color: '#E5E7EB',
                textDecoration: 'none',
                fontSize: '18px',
                fontWeight: '600',
                transition: 'all 0.4s ease',
                position: 'relative',
                padding: '8px 12px',
                borderRadius: '5px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#F1F5F9';
                e.currentTarget.style.background = 'rgba(252, 211, 77, 0.3)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 10px rgba(252, 211, 77, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#E5E7EB';
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              Register
              <span
                style={{
                  position: 'absolute',
                  bottom: -2,
                  left: 0,
                  width: 0,
                  height: '2px',
                  background: '#FCD34D',
                  transition: 'width 0.4s ease',
                  borderRadius: '1px',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.width = '100%')}
                onMouseLeave={(e) => (e.currentTarget.style.width = '0')}
              />
            </Link>
            <Link
              to="/admin-login"
              style={{
                padding: '10px 25px',
                background: 'linear-gradient(45deg, #8B5CF6, #EC4899)',
                color: '#F1F5F9',
                border: 'none',
                borderRadius: '10px',
                textDecoration: 'none',
                fontSize: '17px',
                fontWeight: '700',
                transition: 'all 0.5s ease',
                boxShadow: '0 6px 15px rgba(139, 92, 246, 0.5)',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'linear-gradient(45deg, #EC4899, #FCD34D)';
                e.currentTarget.style.transform = 'scale(1.1) translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(139, 92, 246, 0.7)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'linear-gradient(45deg, #8B5CF6, #EC4899)';
                e.currentTarget.style.transform = 'scale(1) translateY(0)';
                e.currentTarget.style.boxShadow = '0 6px 15px rgba(139, 92, 246, 0.5)';
              }}
            >
              Admin Login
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
            </Link>
          </>
        )}
        {user && (
          <>
            <span
              style={{
                fontSize: '18px',
                fontWeight: '600',
                color: '#E5E7EB',
                transition: 'all 0.4s ease',
                padding: '8px 12px',
                borderRadius: '5px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#F1F5F9';
                e.currentTarget.style.background = 'rgba(252, 211, 77, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#E5E7EB';
                e.currentTarget.style.background = 'transparent';
              }}
            >
              Hello, {user.username}
            </span>
            <button
              onClick={handleLogout}
              style={{
                padding: '10px 25px',
                background: 'linear-gradient(45deg, #8B5CF6, #EC4899)',
                color: '#F1F5F9',
                border: 'none',
                borderRadius: '10px',
                cursor: 'pointer',
                fontSize: '17px',
                fontWeight: '700',
                transition: 'all 0.5s ease',
                boxShadow: '0 6px 15px rgba(139, 92, 246, 0.5)',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'linear-gradient(45deg, #EC4899, #FCD34D)';
                e.currentTarget.style.transform = 'scale(1.1) translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(139, 92, 246, 0.7)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'linear-gradient(45deg, #8B5CF6, #EC4899)';
                e.currentTarget.style.transform = 'scale(1) translateY(0)';
                e.currentTarget.style.boxShadow = '0 6px 15px rgba(139, 92, 246, 0.5)';
              }}
            >
              Logout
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
          </>
        )}
      </div>
      <style>
        {`
          @keyframes fadeInNav {
            from { opacity: 0; transform: translateY(-20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes slideInRight {
            from { opacity: 0; transform: translateX(25px); }
            to { opacity: 1; transform: translateX(0); }
          }
          @keyframes glow {
            from { text-shadow: 0 0 10px rgba(252,211,77,0.7); }
            to { text-shadow: 0 0 20px rgba(252,211,77,0.9), 0 0 30px rgba(236,72,153,0.7); }
          }
          @keyframes pulse {
            0% { opacity: 0.2; }
            50% { opacity: 0.35; }
            100% { opacity: 0.2; }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.7; }
            50% { transform: translateY(-5px) rotate(180deg); opacity: 1; }
          }
          @media (max-width: 768px) {
            nav { 
              padding: 10px 20px; 
              flex-direction: column; 
              gap: 10px; 
              min-height: 80px; 
            }
            div[style*="gap: '25px'"] { 
              flex-wrap: wrap; 
              justify-content: center; 
              gap: 10px !important;
            }
            a[style*="fontSize: '32px'"] { font-size: 24px; }
            button, Link { width: 100%; text-align: center; min-height: 44px; }
          }
        `}
      </style>
    </nav>
  );
}