import { createContext, useContext, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('ph_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => localStorage.getItem('ph_token'));

  const login = useCallback(async (email, senha) => {
    const { data } = await api.post('/auth/login', { email, senha });
    localStorage.setItem('ph_token', data.token);
    localStorage.setItem('ph_user', JSON.stringify(data.usuario));
    setToken(data.token);
    setUser(data.usuario);
    navigate('/dashboard');
  }, [navigate]);

  const register = useCallback(async (nome, email, senha) => {
    await api.post('/auth/register', { nome, email, senha });
    toast.success('Conta criada com sucesso! Faça login.');
    navigate('/login');
  }, [navigate]);

  const logout = useCallback(() => {
    localStorage.removeItem('ph_token');
    localStorage.removeItem('ph_user');
    setToken(null);
    setUser(null);
    navigate('/login');
  }, [navigate]);

  const refreshUser = useCallback(async () => {
    try {
      const { data } = await api.get('/profile');
      setUser(data);
      localStorage.setItem('ph_user', JSON.stringify(data));
    } catch {
      /* silent */
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated: !!token, login, register, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
}