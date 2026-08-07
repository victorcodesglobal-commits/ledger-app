import React, { createContext, useContext, useState, useCallback } from 'react';
import client from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('ledger_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('ledger_token'));

  const persist = (nextToken, nextUser) => {
    localStorage.setItem('ledger_token', nextToken);
    localStorage.setItem('ledger_user', JSON.stringify(nextUser));
    setToken(nextToken);
    setUser(nextUser);
  };

  const signup = useCallback(async ({ name, email, password }) => {
    const { data } = await client.post('/auth/signup', { name, email, password });
    persist(data.token, data.user);
    return data.user;
  }, []);

  const login = useCallback(async ({ email, password }) => {
    const { data } = await client.post('/auth/login', { email, password });
    persist(data.token, data.user);
    return data.user;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('ledger_token');
    localStorage.removeItem('ledger_user');
    setToken(null);
    setUser(null);
  }, []);

  const value = { user, token, isAuthenticated: !!token, signup, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
