import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

export default function VerifyEmail() {
  const { token } = useParams();
  const { verifyEmail } = useContext(AuthContext);
  const navigate = useNavigate();
  const [status, setStatus] = useState({ message: 'Verifying your email...', type: 'loading' }); // loading, success, error

  useEffect(() => {
    const handleVerify = async () => {
      if (!token) {
        setStatus({ message: 'Invalid verification link.', type: 'error' });
        setTimeout(() => navigate('/register'), 2000);
        return;
      }

      try {
        const message = await verifyEmail(token);
        setStatus({ message: message || 'Email verified successfully! Redirecting to login...', type: 'success' });
        setTimeout(() => navigate('/login'), 2000);
      } catch (err) {
        console.error('Verification error:', err);
        setStatus({ message: err.message || 'Verification failed. Please try registering again.', type: 'error' });
        setTimeout(() => navigate('/register'), 3000);
      }
    };

    handleVerify();
  }, [token, verifyEmail, navigate]);

  const getStatusStyle = (type) => {
    const base = {
      padding: '20px',
      borderRadius: 12,
      margin: '20px 0',
      textAlign: 'center',
      fontSize: '16px',
      fontWeight: '500',
      backdropFilter: 'blur(10px)',
    };
    switch (type) {
      case 'loading':
        return { ...base, color: '#E5E7EB', background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.3)' };
      case 'success':
        return { ...base, color: '#FCD34D', background: 'rgba(252,211,77,0.1)', border: '1px solid rgba(252,211,77,0.3)', animation: 'luxuryGlow 2s infinite alternate' };
      case 'error':
        return { ...base, color: '#F87171', background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.3)' };
      default:
        return base;
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #334155 100%)',
        padding: 20,
        position: 'relative',
        overflow: 'hidden',
        fontFamily: "'Poppins', sans-serif",
        color: '#F1F5F9',
        animation: 'elegantFade 1s ease-out',
      }}
    >
      {/* Luxury Background Sparkle Particles */}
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
              animation: `sparkle ${2 + Math.random() * 3}s ease-in-out infinite`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div
        style={{
          maxWidth: 500,
          width: '100%',
          padding: 40,
          background: 'rgba(15, 23, 42, 0.95)',
          borderRadius: 24,
          boxShadow: '0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(252,211,77,0.1)',
          border: '1px solid rgba(139,92,246,0.2)',
          backdropFilter: 'blur(20px)',
          position: 'relative',
          zIndex: 1,
          textAlign: 'center',
          animation: 'slideUp 0.8s ease-out',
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
            marginBottom: 20,
            fontSize: '28px',
            fontWeight: '700',
            letterSpacing: '1px',
            textShadow: '0 0 15px rgba(252, 211, 77, 0.5)',
            animation: 'luxuryGlow 2s infinite alternate',
          }}
        >
          Email Verification ✨
        </h2>
        <div style={getStatusStyle(status.type)} role="alert" aria-live="polite">
          {status.message}
          {status.type === 'loading' && (
            <div
              style={{
                width: 24,
                height: 24,
                border: '3px solid rgba(252,211,77,0.3)',
                borderTop: '3px solid #FCD34D',
                borderRadius: '50%',
                margin: '10px auto',
                animation: 'spin 1s linear infinite',
              }}
            />
          )}
        </div>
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
          from { text-shadow: 0 0 10px rgba(252,211,77,0.5); }
          to { text-shadow: 0 0 20px rgba(252,211,77,0.8), 0 0 30px rgba(139,92,246,0.6); }
        }
        @keyframes shine {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        @keyframes sparkle {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.7; }
          50% { transform: translateY(-10px) rotate(180deg); opacity: 1; }
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @media (max-width: 768px) {
          div[style*="maxWidth: 500"] { margin: 20px auto; padding: 30px 20px; width: 95%; }
        }
      `}</style>
    </div>
  );
}