import { create } from 'zustand';
import api from '../services/api';
import { connectSocket, disconnectSocket } from '../services/socket';

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('accessToken'),
  loading: false,
  error: null,

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const res = await api.post('/api/auth/login', { email, password });
      localStorage.setItem('accessToken', res.data.accessToken);
      localStorage.setItem('refreshToken', res.data.refreshToken);
      connectSocket(res.data.accessToken);
      set({ user: res.data.user, token: res.data.accessToken, loading: false });
    } catch (err) {
      set({ loading: false, error: err.response?.data?.message || 'Login failed' });
    }
  },

  register: async (email, username, password) => {
    set({ loading: true, error: null });
    try {
      const res = await api.post('/api/auth/register', { email, username, password });
      localStorage.setItem('accessToken', res.data.accessToken);
      localStorage.setItem('refreshToken', res.data.refreshToken);
      connectSocket(res.data.accessToken);
      set({ user: res.data.user, token: res.data.accessToken, loading: false });
    } catch (err) {
      set({ loading: false, error: err.response?.data?.message || 'Registration failed' });
    }
  },

  logout: async () => {
    try { await api.post('/api/auth/logout'); } catch { /* ignore */ }
    localStorage.clear();
    disconnectSocket();
    set({ user: null, token: null });
  },

  fetchMe: async () => {
    try {
      const res = await api.get('/api/users/me');
      set({ user: res.data.user });
    } catch { /* token invalid */ }
  },
}));
