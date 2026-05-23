import { useEffect } from 'react';
import { getSocket, connectSocket } from '../services/socket';
import { useChatStore } from '../store/chatStore';
import { useAuthStore } from '../store/authStore';

export const useSocket = () => {
  const token = useAuthStore((s) => s.token);
  const { receiveMessage, setTyping, updateUserPresence } = useChatStore();

  useEffect(() => {
    if (!token) return;
    const socket = connectSocket(token);

    socket.on('receive_message', ({ message }) => receiveMessage(message));
    socket.on('user_typing', ({ userId, channelId }) => setTyping(userId, channelId, true));
    socket.on('user_stop_typing', ({ userId, channelId }) => setTyping(userId, channelId, false));
    socket.on('user_online', ({ userId }) => updateUserPresence(userId, 'online'));
    socket.on('user_offline', ({ userId }) => updateUserPresence(userId, 'offline'));

    return () => {
      socket.off('receive_message');
      socket.off('user_typing');
      socket.off('user_stop_typing');
      socket.off('user_online');
      socket.off('user_offline');
    };
  }, [token]);
};
