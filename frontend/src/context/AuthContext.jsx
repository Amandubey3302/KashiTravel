import React, { createContext, useContext, useState, useEffect } from 'react';
import client from '../api/client';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(() => {
    const savedUser = localStorage.getItem('kashi_admin_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('kashi_admin_token') || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyToken = async () => {
      const storedToken = localStorage.getItem('kashi_admin_token');
      if (storedToken) {
        try {
          const res = await client.get('/admin/me');
          if (res.data && res.data.admin) {
            setAdmin(res.data.admin);
            localStorage.setItem('kashi_admin_user', JSON.stringify(res.data.admin));
          }
        } catch (err) {
          console.warn('Admin token verification failed:', err.message);
          logout();
        }
      }
      setLoading(false);
    };

    verifyToken();
  }, []);

  const login = async (email, password) => {
    const res = await client.post('/admin/login', { email, password });
    if (res.data && res.data.token) {
      const receivedToken = res.data.token;
      const adminData = res.data.admin;

      localStorage.setItem('kashi_admin_token', receivedToken);
      localStorage.setItem('kashi_admin_user', JSON.stringify(adminData));

      setToken(receivedToken);
      setAdmin(adminData);
      return res.data;
    }
    throw new Error(res.data?.message || 'Login failed');
  };

  const logout = () => {
    localStorage.removeItem('kashi_admin_token');
    localStorage.removeItem('kashi_admin_user');
    setToken(null);
    setAdmin(null);
  };

  const updateAdminUser = (newAdmin) => {
    setAdmin(newAdmin);
    if (newAdmin) {
      localStorage.setItem('kashi_admin_user', JSON.stringify(newAdmin));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        admin,
        token,
        isAuthenticated: !!token,
        loading,
        login,
        logout,
        updateAdminUser
      }}
    >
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

