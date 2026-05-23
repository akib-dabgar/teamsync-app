import { useEffect } from 'react';
import { useSocket } from '../hooks/useSocket';
import { useChatStore } from '../store/chatStore';
import Sidebar from '../components/Sidebar';
import ChatArea from '../components/ChatArea';
import UsersPanel from '../components/UsersPanel';

export default function ChatPage() {
  useSocket();
  const fetchUsers = useChatStore((s) => s.fetchUsers);

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="app-layout">
      <Sidebar />
      <ChatArea />
      <UsersPanel />
    </div>
  );
}
