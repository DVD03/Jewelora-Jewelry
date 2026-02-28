// Updated src/pages/Register.jsx
import React, { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

export default function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    nic: '',
    fullName: '',
    address: '',
    phone: '',
  });
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('register'); // 'register' or 'otp'
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Real-time validation
    let newError = '';
    switch (name) {
      case 'username':
        if (value && (value.length < 3 || value.length > 20 || !/^[a-zA-Z0-9_]+$/.test(value))) {
          newError = 'Username must be 3-20 chars (letters, numbers, underscores only)';
        }
        break;
      case 'email':
        if (value && !/^\S+@\S+\.\S+$/.test(value)) {
          newError = 'Invalid email format';
        }
        break;
      case 'password':
        if (value && value.length < 8) {
          newError = 'Password must be at least 8 characters with uppercase, lowercase, number, and special char';
        } else if (value && !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(value)) {
          newError = 'Password must include uppercase, lowercase, number, and special character';
        }
        break;
      case 'nic':
        if (value && (value.length < 3 || !/^[A-Z]{1,2}\d{9}[A-Z]?$|^ADMIN-\d+$/.test(value))) {
          newError = 'Invalid NIC format (e.g., 123456789V or ADMIN-001)';
        }
        break;
      case 'fullName':
        if (value && (value.length < 2 || !/^[a-zA-Z\s]+$/.test(value))) {
          newError = 'Full name must be letters and spaces only (min 2 chars)';
        }
        break;
      case 'address':
        if (value && value.length < 5) {
          newError = 'Address must be at least 5 characters';
        }
        break;
      case 'phone':
        if (value && !/^\+?[\d\s-()]{10,}$/.test(value)) {
          newError = 'Invalid phone number format';
        }
        break;
      default:
        break;
    }
    setError(newError);
  };

  const validateForm = () => {
    const errors = [];
    if (!formData.username.trim() || formData.username.length < 3) errors.push('Username required (min 3 chars)');
    if (!formData.email || !/^\S+@\S+\.\S+$/.test(formData.email)) errors.push('Valid email required');
    if (formData.password.length < 8) errors.push('Password min 8 chars with complexity');
    if (!formData.nic.trim() || formData.nic.length < 3) errors.push('NIC required (min 3 chars)');
    if (!formData.fullName.trim()) errors.push('Full name required');
    if (!formData.address.trim()) errors.push('Address required');
    if (formData.phone && !/^\+?[\d\s-()]{10,}$/.test(formData.phone)) errors.push('Valid phone required');
    if (errors.length > 0) {
      setError(errors.join(', '));
      return false;
    }
    return true;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!validateForm()) return;
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', formData);
      setSuccess('Registration successful! Enter the OTP sent to your email.');
      setStep('otp');
      setError('');
    } catch (err) {
      setError(
        err.response?.data?.error ||
        err.response?.data?.errors?.map(e => e.msg).join(', ') ||
        'Registration failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleOTPSubmit = async (e) => {
    e.preventDefault();
    if (otp.length !== 6 || !/^\d{6}$/.test(otp)) {
      setError('Enter valid 6-digit OTP');
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/verify-otp', { 
        otp, 
        email: formData.email 
      });
      login(res.data);
      setSuccess('Verified! Redirecting...');
      setTimeout(() => navigate('/'), 1500);
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    try {
      await axios.post('http://localhost:5000/api/auth/resend-otp', { email: formData.email });
      setSuccess('New OTP sent! Check your email.');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to resend OTP');
    }
  };

  const renderOTPForm = () => (
    <div>
      <h3 style={{ color: '#FCD34D', textAlign: 'center', marginBottom: 20 }}>Enter OTP</h3>
      <form onSubmit={handleOTPSubmit}>
        <input
          type="text"
          placeholder="6-digit OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
          maxLength={6}
          required
          style={{
            width: '100%',
            padding: '16px 20px',
            borderRadius: 16,
            border: error ? '2px solid #F87171' : '1px solid rgba(139,92,246,0.3)',
            background: 'rgba(30, 41, 59, 0.8)',
            color: '#F1F5F9',
            fontSize: 18,
            textAlign: 'center',
            letterSpacing: '5px',
            minHeight: '44px',
            backdropFilter: 'blur(10px)',
          }}
        />
        <button
          type="submit"
          disabled={loading || otp.length !== 6}
          style={{
            width: '100%',
            padding: 16,
            background: loading || otp.length !== 6 ? 'rgba(75,85,99,0.5)' : 'linear-gradient(45deg, #8B5CF6, #EC4899)',
            color: '#F1F5F9',
            border: 'none',
            borderRadius: 16,
            cursor: loading || otp.length !== 6 ? 'not-allowed' : 'pointer',
            fontSize: 16,
            fontWeight: '700',
            minHeight: '48px',
            marginTop: 10,
          }}
        >
          {loading ? 'Verifying...' : 'Verify OTP'}
        </button>
      </form>
      <button
        onClick={handleResendOTP}
        disabled={loading}
        style={{
          width: '100%',
          padding: 12,
          background: 'rgba(139,92,246,0.3)',
          color: '#F1F5F9',
          border: 'none',
          borderRadius: 12,
          cursor: loading ? 'not-allowed' : 'pointer',
          marginTop: 10,
          minHeight: '44px',
        }}
      >
        Resend OTP
      </button>
      <button
        onClick={() => setStep('register')}
        style={{
          width: '100%',
          padding: 12,
          background: 'rgba(75,85,99,0.5)',
          color: '#F1F5F9',
          border: 'none',
          borderRadius: 12,
          marginTop: 10,
          minHeight: '44px',
        }}
      >
        Back to Register
      </button>
    </div>
  );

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
      {/* Particles */}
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
          borderRadius: 24,
          background: 'rgba(15, 23, 42, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(139,92,246,0.2)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(252,211,77,0.1)',
          position: 'relative',
          zIndex: 1,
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
            marginBottom: 25,
            textAlign: 'center',
            fontSize: '28px',
            fontWeight: '700',
            letterSpacing: '1px',
            transition: 'color 0.3s ease',
            textShadow: '0 0 15px rgba(252, 211, 77, 0.5)',
            animation: 'luxuryGlow 2s infinite alternate',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#EC4899')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#FCD34D')}
        >
          {step === 'register' ? 'Join the Sparkle ✨' : 'Verify Email'}
        </h2>
        {step === 'register' ? (
          <form onSubmit={handleRegister} style={{ display: 'grid', gap: 15 }}>
            <input
              type="text"
              name="username"
              placeholder="Username (3-20 chars)"
              value={formData.username}
              onChange={handleChange}
              required
              style={{
                padding: '16px 20px',
                borderRadius: 16,
                border: error && formData.username ? '2px solid #F87171' : '1px solid rgba(139,92,246,0.3)',
                background: 'rgba(30, 41, 59, 0.8)',
                color: '#F1F5F9',
                fontSize: 16,
                minHeight: '44px',
                backdropFilter: 'blur(10px)',
              }}
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
              style={{
                padding: '16px 20px',
                borderRadius: 16,
                border: error && formData.email ? '2px solid #F87171' : '1px solid rgba(139,92,246,0.3)',
                background: 'rgba(30, 41, 59, 0.8)',
                color: '#F1F5F9',
                fontSize: 16,
                minHeight: '44px',
                backdropFilter: 'blur(10px)',
              }}
            />
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Password (min 8 chars, complex)"
                value={formData.password}
                onChange={handleChange}
                required
                style={{
                  padding: '16px 20px',
                  borderRadius: 16,
                  border: error && formData.password ? '2px solid #F87171' : '1px solid rgba(139,92,246,0.3)',
                  background: 'rgba(30, 41, 59, 0.8)',
                  color: '#F1F5F9',
                  fontSize: 16,
                  width: '100%',
                  minHeight: '44px',
                  backdropFilter: 'blur(10px)',
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: 15,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: '#9CA3AF',
                  cursor: 'pointer',
                  fontSize: 18,
                }}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
            <input
              type="text"
              name="nic"
              placeholder="NIC (e.g., 123456789V)"
              value={formData.nic}
              onChange={handleChange}
              required
              style={{
                padding: '16px 20px',
                borderRadius: 16,
                border: error && formData.nic ? '2px solid #F87171' : '1px solid rgba(139,92,246,0.3)',
                background: 'rgba(30, 41, 59, 0.8)',
                color: '#F1F5F9',
                fontSize: 16,
                minHeight: '44px',
                backdropFilter: 'blur(10px)',
              }}
            />
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              required
              style={{
                padding: '16px 20px',
                borderRadius: 16,
                border: error && formData.fullName ? '2px solid #F87171' : '1px solid rgba(139,92,246,0.3)',
                background: 'rgba(30, 41, 59, 0.8)',
                color: '#F1F5F9',
                fontSize: 16,
                minHeight: '44px',
                backdropFilter: 'blur(10px)',
              }}
            />
            <input
              type="text"
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
              required
              style={{
                padding: '16px 20px',
                borderRadius: 16,
                border: error && formData.address ? '2px solid #F87171' : '1px solid rgba(139,92,246,0.3)',
                background: 'rgba(30, 41, 59, 0.8)',
                color: '#F1F5F9',
                fontSize: 16,
                minHeight: '44px',
                backdropFilter: 'blur(10px)',
              }}
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone (e.g., +94 123 456 789)"
              value={formData.phone}
              onChange={handleChange}
              style={{
                padding: '16px 20px',
                borderRadius: 16,
                border: error && formData.phone ? '2px solid #F87171' : '1px solid rgba(139,92,246,0.3)',
                background: 'rgba(30, 41, 59, 0.8)',
                color: '#F1F5F9',
                fontSize: 16,
                minHeight: '44px',
                backdropFilter: 'blur(10px)',
              }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: 16,
                background: loading ? 'rgba(75,85,99,0.5)' : 'linear-gradient(45deg, #8B5CF6, #EC4899)',
                color: '#F1F5F9',
                border: 'none',
                borderRadius: 16,
                cursor: loading ? 'not-allowed' : 'pointer',
                fontSize: 16,
                fontWeight: '700',
                minHeight: '48px',
                textTransform: 'uppercase',
                letterSpacing: '1px',
              }}
            >
              {loading ? 'Registering...' : 'Register & Send OTP'}
            </button>
          </form>
        ) : (
          renderOTPForm()
        )}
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
              animation: 'elegantFade 0.5s ease-in forwards',
              boxShadow: '0 4px 15px rgba(248,113,113,0.2)',
            }}
          >
            {error}
          </p>
        )}
        {success && (
          <p
            style={{
              color: '#FCD34D',
              marginTop: 20,
              textAlign: 'center',
              fontSize: 14,
              padding: '12px 20px',
              background: 'rgba(252,211,77,0.1)',
              borderRadius: 12,
              borderLeft: '4px solid #FCD34D',
              animation: 'elegantFade 0.5s ease-in forwards',
              boxShadow: '0 4px 15px rgba(252,211,77,0.2)',
            }}
          >
            {success}
          </p>
        )}
        <p
          style={{
            marginTop: 20,
            textAlign: 'center',
            color: '#9CA3AF',
            fontSize: 14,
          }}
        >
          Already have an account?{' '}
          <Link
            to="/login"
            style={{
              color: '#FCD34D',
              textDecoration: 'none',
              fontWeight: '600',
              transition: 'all 0.3s ease',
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
            Sign In
          </Link>
        </p>
      </div>
      <style>{`
        @keyframes elegantFade {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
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
        @media (max-width: 768px) {
          div[style*="maxWidth: 500"] { margin: 20px auto; padding: 30px 20px; width: 95%; }
          input { padding: 14px 16px; fontSize: 16px; min-height: 44px; }
          button { minHeight: 44px; }
        }
      `}</style>
    </div>
  );
}