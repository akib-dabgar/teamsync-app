import { create } from 'zustand';
import api from '../services/api';
import { getSocket } from '../services/socket';

export const useDMStore = create((set, get) => ({
  conversations: [],
  activeConversation: null,
  dmMessages: [],
  dmTypingUsers: {},

  fetchConversations: async () => {
    const res = await api.get('/api/dm');
    set({ conversations: res.data.conversations });
  },

  startDM: async (userId) => {
    const res = await api.post('/api/dm/start', { userId });
    const conv = res.data.conversation;
    // Add or update in list
    set((s) => {
      const exists = s.conversations.find((c) => c._id === conv._id);
      return {
        conversations: exists
          ? s.conversations.map((c) => (c._id === conv._id ? conv : c))
          : [conv, ...s.conversations],
      };
    });
    return conv;
  },

  setActiveConversation: (conv) => {
    const prev = get().activeConversation;
    const socket = getSocket();
    if (prev) socket?.emit('leave_dm', { conversationId: prev._id });
    socket?.emit('join_dm', { conversationId: conv._id });
    set({ activeConversation: conv, dmMessages: [] });
    // Load history
    api.get(`/api/dm/${conv._id}/messages`).then((res) => {
      set({ dmMessages: res.data.messages });
    });
  },

  sendDM: (content, type = 'text', fileName = null) => {
    const { activeConversation } = get();
    if (!activeConversation) return;
    getSocket()?.emit('send_dm', {
      conversationId: activeConversation._id,
      content, type, fileName,
    });
  },

  receiveDM: (message, conversationId) => {
    const { activeConversation } = get();
    if (activeConversation?._id === conversationId) {
      set((s) => ({ dmMessages: [...s.dmMessages, message] }));
    }
    // Update last message in conversation list
    set((s) => ({
      conversations: s.conversations.map((c) =>
        c._id === conversationId ? { ...c, lastMessageAt: new Date() } : c
      ),
    }));
  },

  setDMTyping: (userId, conversationId, isTyping) => {
    set((s) => ({
      dmTypingUsers: { ...s.dmTypingUsers, [`${conversationId}:${userId}`]: isTyping ? userId : null },
    }));
  },

  clearActive: () => set({ activeConversation: null, dmMessages: [] }),
}));
