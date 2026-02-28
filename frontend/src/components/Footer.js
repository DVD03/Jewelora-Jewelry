import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const footer = document.querySelector('footer');
      if (footer) {
        const rect = footer.getBoundingClientRect();
        setIsVisible(rect.top <= window.innerHeight * 0.8);
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <footer
      style={{
        background: isVisible
          ? 'linear-gradient(135deg, #8B5CF6, #EC4899, #F59E0B)'
          : 'linear-gradient(135deg, #EC4899, #F59E0B, #D97706)',
        color: '#F1F5F9',
        padding: isVisible ? '50px 20px' : '40px 20px',
        fontFamily: "'Poppins', sans-serif",
        textAlign: 'center',
        marginTop: 40,
        boxShadow: isVisible ? '0 -6px 20px rgba(139, 92, 246, 0.6)' : '0 -4px 15px rgba(236, 72, 153, 0.4)',
        position: 'relative',
        overflow: 'hidden',
        animation: 'elegantFade 1s ease-in-out',
        transition: 'all 0.4s ease',
        transform: isVisible ? 'scale(1.01)' : 'scale(1)',
        minHeight: '300px',
        border: 'none',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = isVisible ? '0 -8px 25px rgba(139, 92, 246, 0.7)' : '0 -6px 20px rgba(236, 72, 153, 0.5)')}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = isVisible ? '0 -6px 20px rgba(139, 92, 246, 0.6)' : '0 -4px 15px rgba(236, 72, 153, 0.4)')}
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
          animation: 'pulse 3s infinite ease-in-out',
        }}
      />
      {/* Enhanced Floating Particles for Luxury Sparkle */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: '3px',
              height: '3px',
              background: '#FCD34D',
              borderRadius: '50%',
              opacity: 0.9,
              animation: `sparkle ${2.5 + i * 0.3}s ease-in-out infinite`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.4}s`,
              boxShadow: '0 0 5px #FCD34D',
            }}
          />
        ))}
      </div>
      <div
        style={{
          maxWidth: 1100,
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: 30,
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div
          style={{
            flex: 1,
            minWidth: 200,
            transform: 'translateY(20px)',
            opacity: 0,
            animation: 'slideUp 0.7s ease-out forwards',
            animationDelay: '0.2s',
          }}
        >
          <h3
            style={{
              fontSize: '22px',
              fontWeight: '800',
              marginBottom: 15,
              transition: 'color 0.3s ease, transform 0.3s ease',
              letterSpacing: '1.2px',
              textTransform: 'uppercase',
              animation: 'luxuryGlow 1.5s infinite alternate',
              color: '#F1F5F9',
              textShadow: '0 0 10px rgba(252, 211, 77, 0.5)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#FCD34D';
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.textShadow = '0 0 20px #FCD34D';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#F1F5F9';
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.textShadow = '0 0 10px rgba(252, 211, 77, 0.5)';
            }}
          >
            Jewelora Jewelry
          </h3>
          <p
            style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#E5E7EB',
              transition: 'color 0.3s ease',
            }}
          >
            Discover timeless elegance with our exquisite collections, crafted for sparkle and sophistication.
          </p>
        </div>
        {/* ... (rest of the footer remains the same, but add luxuryGlow to other h3s similarly) */}
        <div
          style={{
            flex: 1,
            minWidth: 200,
            transform: 'translateY(20px)',
            opacity: 0,
            animation: 'slideUp 0.7s ease-out forwards',
            animationDelay: '0.3s',
          }}
        >
          <h3
            style={{
              fontSize: '22px',
              fontWeight: '800',
              marginBottom: 15,
              transition: 'color 0.3s ease, transform 0.3s ease',
              letterSpacing: '1.2px',
              textTransform: 'uppercase',
              animation: 'luxuryGlow 1.5s infinite alternate',
              color: '#F1F5F9',
              textShadow: '0 0 10px rgba(252, 211, 77, 0.5)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#FCD34D';
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.textShadow = '0 0 20px #FCD34D';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#F1F5F9';
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.textShadow = '0 0 10px rgba(252, 211, 77, 0.5)';
            }}
          >
            Quick Links
          </h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {['Home', 'Cart', 'Orders', 'Custom Order', 'Profile'].map((item) => (
              <li key={item} style={{ marginBottom: 10, transform: 'translateX(0)', transition: 'transform 0.3s ease' }}>
                <Link
                  to={item === 'Home' ? '/' : item === 'Custom Order' ? '/custom-order' : `/${item.toLowerCase().replace(' ', '-')}`}
                  style={{
                    color: '#E5E7EB',
                    textDecoration: 'none',
                    fontSize: '16px',
                    transition: 'color 0.3s ease, transform 0.3s ease',
                    display: 'inline-block',
                    position: 'relative',
                    padding: '3px 6px',
                    borderRadius: '3px',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#F1F5F9';
                    e.currentTarget.style.transform = 'translateX(8px)';
                    e.currentTarget.style.background = 'rgba(252, 211, 77, 0.25)';
                    e.currentTarget.style.boxShadow = '0 0 10px rgba(252, 211, 77, 0.5)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#E5E7EB';
                    e.currentTarget.style.transform = 'translateX(0)';
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {item}
                  <span
                    style={{
                      position: 'absolute',
                      bottom: -2,
                      left: 0,
                      width: 0,
                      height: '2px',
                      background: '#FCD34D',
                      transition: 'width 0.3s ease',
                      borderRadius: '1px',
                    }}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div
          style={{
            flex: 1,
            minWidth: 200,
            transform: 'translateY(20px)',
            opacity: 0,
            animation: 'slideUp 0.7s ease-out forwards',
            animationDelay: '0.4s',
          }}
        >
          <h3
            style={{
              fontSize: '22px',
              fontWeight: '800',
              marginBottom: 15,
              transition: 'color 0.3s ease, transform 0.3s ease',
              letterSpacing: '1.2px',
              textTransform: 'uppercase',
              animation: 'luxuryGlow 1.5s infinite alternate',
              color: '#F1F5F9',
              textShadow: '0 0 10px rgba(252, 211, 77, 0.5)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#FCD34D';
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.textShadow = '0 0 20px #FCD34D';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#F1F5F9';
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.textShadow = '0 0 10px rgba(252, 211, 77, 0.5)';
            }}
          >
            Contact Us
          </h3>
          <p
            style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#E5E7EB',
              transition: 'color 0.3s ease',
            }}
          >
            Email: support@jewelorajewelry.com
            <br />
            Phone: +1 (123) 456-7890
            <br />
            Address: 123 Sparkle St, Jewel City
          </p>
        </div>
      </div>
      <div
        style={{
          marginTop: 30,
          borderTop: '1px solid #FCD34D',
          paddingTop: 20,
          fontSize: '14px',
          color: '#E5E7EB',
          position: 'relative',
          zIndex: 1,
          transform: 'translateY(20px)',
          opacity: 0,
          animation: 'slideUp 0.7s ease-out forwards',
          animationDelay: '0.5s',
        }}
      >
        © {new Date().getFullYear()} Jewelora Jewelry. All rights reserved.
      </div>
      <style>{`
        @keyframes elegantFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes luxuryGlow {
          from { text-shadow: 0 0 8px rgba(252,211,77,0.6); }
          to { text-shadow: 0 0 15px rgba(252,211,77,0.8), 0 0 25px rgba(139,92,246,0.6); }
        }
        @keyframes pulse {
          0% { opacity: 0.15; }
          50% { opacity: 0.3; }
          100% { opacity: 0.15; }
        }
        @keyframes sparkle {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.8; }
          50% { transform: translateY(-5px) rotate(180deg); opacity: 1; box-shadow: 0 0 10px #FCD34D; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.8; }
          50% { transform: translateY(-10px) rotate(180deg); opacity: 1; }
        }
        @media (max-width: 768px) {
          footer { padding: 30px 10px; gap: 20px !important; }
          div[style*="maxWidth: 1100"] { flex-direction: column !important; align-items: center; text-align: center; gap: 20px !important; }
          h3[style*="fontSize: '22px'"] { font-size: 20px; }
        }
      `}</style>
    </footer>
  );
}