import { useEffect } from 'react';
import { useSocket } from '../hooks/useSocket';
import { useChatStore } from '../store/chatStore';
import { useDMStore } from '../store/dmStore';
import Sidebar from '../components/Sidebar';
import ChatArea from '../components/ChatArea';
import DMArea from '../components/DMArea';
import UsersPanel from '../components/UsersPanel';

export default function ChatPage() {
  useSocket();
  const fetchUsers = useChatStore((s) => s.fetchUsers);
  const activeConversation = useDMStore((s) => s.activeConversation);

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="app-layout">
      <Sidebar />
      {activeConversation ? <DMArea /> : <ChatArea />}
      <UsersPanel />
    </div>
  );
}
