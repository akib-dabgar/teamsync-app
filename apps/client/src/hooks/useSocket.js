import { useEffect } from 'react';
import { getSocket, connectSocket } from '../services/socket';
import { useChatStore } from '../store/chatStore';
import { useDMStore } from '../store/dmStore';
import { useAuthStore } from '../store/authStore';

export const useSocket = () => {
  const token = useAuthStore((s) => s.token);
  const { receiveMessage, setTyping, updateUserPresence } = useChatStore();
  const { receiveDM, setDMTyping } = useDMStore();

  useEffect(() => {
    if (!token) return;
    const socket = connectSocket(token);

    // Channel events
    socket.on('receive_message', ({ message }) => receiveMessage(message));
    socket.on('user_typing', ({ userId, channelId }) => setTyping(userId, channelId, true));
    socket.on('user_stop_typing', ({ userId, channelId }) => setTyping(userId, channelId, false));

    // Presence events
    socket.on('user_online', ({ userId }) => updateUserPresence(userId, 'online'));
    socket.on('user_offline', ({ userId }) => updateUserPresence(userId, 'offline'));

    // DM events
    socket.on('receive_dm', ({ message, conversationId }) => receiveDM(message, conversationId));
    socket.on('dm_user_typing', ({ userId, conversationId }) => setDMTyping(userId, conversationId, true));
    socket.on('dm_user_stop_typing', ({ userId, conversationId }) => setDMTyping(userId, conversationId, false));

    return () => {
      socket.off('receive_message');
      socket.off('user_typing');
      socket.off('user_stop_typing');
      socket.off('user_online');
      socket.off('user_offline');
      socket.off('receive_dm');
      socket.off('dm_user_typing');
      socket.off('dm_user_stop_typing');
    };
  }, [token]);
};
