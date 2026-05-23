import { create } from 'zustand';
import api from '../services/api';
import { getSocket } from '../services/socket';

export const useChatStore = create((set, get) => ({
  channels: [],
  activeChannel: null,
  messages: [],
  typingUsers: {},
  users: [],

  fetchChannels: async () => {
    const res = await api.get('/api/channels');
    set({ channels: res.data.channels });
  },

  createChannel: async (name, description = '') => {
    const res = await api.post('/api/channels', { name, description });
    set((s) => ({ channels: [...s.channels, res.data.channel] }));
    return res.data.channel;
  },

  setActiveChannel: (channel) => {
    const prev = get().activeChannel;
    const socket = getSocket();
    if (prev) socket?.emit('leave_channel', { channelId: prev._id });
    socket?.emit('join_channel', { channelId: channel._id });
    set({ activeChannel: channel, messages: [] });
    // Load history
    api.get(`/api/channels/${channel._id}/messages`).then((res) => {
      set({ messages: [...res.data.messages].reverse() });
    });
  },

  sendMessage: (content, type = 'text', fileName = null) => {
    const { activeChannel } = get();
    if (!activeChannel) return;
    getSocket()?.emit('send_message', { channelId: activeChannel._id, content, type, fileName });
  },

  receiveMessage: (message) => {
    set((s) => ({ messages: [...s.messages, message] }));
  },

  setTyping: (userId, channelId, isTyping) => {
    set((s) => ({
      typingUsers: { ...s.typingUsers, [`${channelId}:${userId}`]: isTyping ? userId : null },
    }));
  },

  fetchUsers: async () => {
    const res = await api.get('/api/users');
    set({ users: res.data.users });
  },

  updateUserPresence: (userId, status) => {
    set((s) => ({
      users: s.users.map((u) => u._id === userId ? { ...u, status } : u),
    }));
  },
}));
