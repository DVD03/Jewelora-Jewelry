// Updated src/contexts/AuthContext.js (minor updates for OTP flow)
import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || '');

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const initialUser = {
          id: payload.id,
          username: payload.username,
          role: payload.role,
          verified: payload.verified || false,
        };
        setUser(initialUser);
        axios.get('http://localhost:5000/api/profile')
          .then(res => setUser({ ...initialUser, ...res.data }))
          .catch(() => {
            localStorage.removeItem('token');
            setToken('');
            setUser(null);
          });
      } catch {
        localStorage.removeItem('token');
        setToken('');
        setUser(null);
      }
    } else {
      setUser(null);
      delete axios.defaults.headers.common['Authorization'];
    }
  }, [token]);

  const login = (data) => {
    setToken(data.token);
    localStorage.setItem('token', data.token);
    setUser(data.user);
    axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
  };

  const logout = () => {
    setToken('');
    localStorage.removeItem('token');
    setUser(null);
    delete axios.defaults.headers.common['Authorization'];
  };

  // Add verifyEmail if needed, but now handled in components
  const verifyEmail = async (otp, email) => {
    const res = await axios.post('http://localhost:5000/api/auth/verify-otp', { otp, email });
    login(res.data);
    return res.data.message;
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, verifyEmail }}>
      {children}
    </AuthContext.Provider>
  );
};