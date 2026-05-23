import { useEffect, useRef } from 'react';
import { useChatStore } from '../store/chatStore';
import { useDMStore } from '../store/dmStore';
import MessageItem from './MessageItem';
import MessageInput from './MessageInput';

export default function ChatArea() {
  const activeChannel = useChatStore((s) => s.activeChannel);
  const messages = useChatStore((s) => s.messages);
  const typingUsers = useChatStore((s) => s.typingUsers);
  const bottomRef = useRef();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const activeTypers = activeChannel
    ? Object.entries(typingUsers)
        .filter(([k, v]) => k.startsWith(activeChannel._id) && v)
        .map(([, v]) => v)
    : [];

  if (!activeChannel) {
    return (
      <div className="chat-area">
        <div className="empty-state">
          <div className="icon">💬</div>
          <h2>Welcome to TeamSync</h2>
          <p>Select a channel from the sidebar to start chatting with your team in real-time.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-area">
      <div className="chat-header">
        <span style={{ fontSize: 20, color: 'var(--text-muted)' }}>#</span>
        <div>
          <div className="channel-name">{activeChannel.name}</div>
          {activeChannel.description && <div className="channel-desc">{activeChannel.description}</div>}
        </div>
        <div style={{ marginLeft: 'auto', fontSize: 13, color: 'var(--text-muted)' }}>
          {messages.length} messages
        </div>
      </div>

      <div className="messages-list">
        {messages.length === 0 && (
          <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 14, padding: '40px 0' }}>
            No messages yet — be the first to say hi! 👋
          </div>
        )}
        {messages.map((m) => (
          <MessageItem key={m._id || m.content + m.createdAt} message={m} />
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="typing-indicator">
        {activeTypers.length > 0 && (
          <>
            <span className="typing-dot" /><span className="typing-dot" /><span className="typing-dot" />
            {' '}{activeTypers.join(', ')} {activeTypers.length === 1 ? 'is' : 'are'} typing…
          </>
        )}
      </div>

      <MessageInput channelId={activeChannel._id} />
    </div>
  );
}
