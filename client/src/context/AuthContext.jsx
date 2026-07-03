import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { api, setAuthToken } from '../services/api';

const AuthContext = createContext(null);

const STORAGE_KEY = 'ombms_auth';

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed?.token) {
          setAuthToken(parsed.token);
          setToken(parsed.token);
          setUser(parsed.user || null);
        }
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setLoading(false);
  }, []);

  const auth = useMemo(
    () => ({
      token,
      user,
      loading,
      isAuthed: Boolean(token && user),
      isAdmin: user?.role === 'admin',
      async login(email, password) {
        const { data } = await api.post('/api/auth/login', { email, password });
        setAuthToken(data.token);
        setToken(data.token);
        setUser(data.user);
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ token: data.token, user: data.user }));
        toast.success('Welcome back');
        return data.user;
      },
      async register(name, email, password) {
        const { data } = await api.post('/api/auth/register', { name, email, password });
        setAuthToken(data.token);
        setToken(data.token);
        setUser(data.user);
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ token: data.token, user: data.user }));
        toast.success('Account created');
      },
      async logout() {
        setAuthToken(null);
        setToken(null);
        setUser(null);
        localStorage.removeItem(STORAGE_KEY);
        toast.success('Logged out');
      },
      async refreshMe() {
        const { data } = await api.get('/api/auth/me');
        setUser(data.user);
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ token, user: data.user }));
      },
    }),
    [token, user, loading]
  );

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

