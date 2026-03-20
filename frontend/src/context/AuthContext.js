import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const setAxiosAuth = (token) => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common['Authorization'];
    }
  };

  // Decode JWT to reconstruct user + tenant on page reload
  const decodeToken = (token) => {
    try {
      const payload = token.split('.')[1];
      const decoded = JSON.parse(atob(payload));
      return {
        id: decoded.id,
        email: decoded.email,
        role: decoded.role,
        tenant_id: decoded.tenant_id,
        tenant: {
          slug: decoded.slug
        }
      };
    } catch {
      return null;
    }
  };

  // Check for existing token on load
  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (token) {
      setAxiosAuth(token);
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch {
          // Fallback to token decode
          const decoded = decodeToken(token);
          if (decoded) setUser(decoded);
        }
      } else {
        const decoded = decodeToken(token);
        if (decoded) setUser(decoded);
      }
    }
    setLoading(false);
  }, []);

  const login = useCallback((userData, token) => {
    // Support both login(userData, token) and login(userData) patterns
    if (token) {
      localStorage.setItem('token', token);
      setAxiosAuth(token);
    }
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setAxiosAuth(null);
  }, []);

  const value = {
    user,
    login,
    logout,
    loading
  };

  if (loading) {
    return null; // Don't flash anything while checking auth
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};