// New src/pages/VerifyOTP.jsx (for standalone verification if needed, e.g., from login)
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useSearchParams, useNavigate } from 'react-router-dom';

export default function VerifyOTP() {
  const [searchParams] = useSearchParams();
  const [otp, setOtp] = useState('');
  const [email, setEmail] = useState(searchParams.get('email') || '');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (otp.length !== 6) {
      setError('Enter valid 6-digit OTP');
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/verify-otp', { otp, email });
      // Assuming token is returned, store in localStorage and redirect
      localStorage.setItem('token', res.data.token);
      navigate('/profile');
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    // Similar styled form as in Register OTP step
    <div>{/* JSX for OTP form */}</div>
  );
}