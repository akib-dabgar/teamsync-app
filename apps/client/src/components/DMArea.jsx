import { useEffect, useRef } from 'react';
import { useDMStore } from '../store/dmStore';
import { useAuthStore } from '../store/authStore';
import MessageItem from './MessageItem';
import DMInput from './DMInput';

export default function DMArea() {
  const { activeConversation, dmMessages, dmTypingUsers } = useDMStore();
  const me = useAuthStore((s) => s.user);
  const bottomRef = useRef();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [dmMessages]);

  if (!activeConversation) return null;

  // Get the other person's name
  const other = activeConversation.participants?.find(
    (p) => p._id !== me?._id && String(p._id) !== String(me?._id)
  );
  const otherName = other?.username || 'Direct Message';
  const initial = otherName[0]?.toUpperCase();

  const activeTypers = Object.entries(dmTypingUsers)
    .filter(([k, v]) => k.startsWith(activeConversation._id) && v)
    .map(([, v]) => v);

  return (
    <div className="chat-area">
      <div className="chat-header" style={{ gap: 12 }}>
        <div className="user-avatar" style={{ width: 34, height: 34, fontSize: 13, background: `hsl(${otherName.charCodeAt(0) * 13 % 360}, 60%, 40%)` }}>
          {initial}
        </div>
        <div>
          <div className="channel-name">{otherName}</div>
          <div className="channel-desc" style={{ color: other?.status === 'online' ? 'var(--success)' : 'var(--text-muted)', fontSize: 12 }}>
            {other?.status === 'online' ? '● Online' : '○ Offline'}
          </div>
        </div>
        <div style={{ marginLeft: 'auto', fontSize: 13, color: 'var(--text-muted)' }}>
          Direct Message
        </div>
      </div>

      <div className="messages-list">
        {dmMessages.length === 0 && (
          <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 14, padding: '40px 0' }}>
            Start your private conversation with <strong>{otherName}</strong> 🔒
          </div>
        )}
        {dmMessages.map((m) => (
          <MessageItem key={m._id || m.content + m.createdAt} message={m} />
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="typing-indicator">
        {activeTypers.length > 0 && (
          <>
            <span className="typing-dot" /><span className="typing-dot" /><span className="typing-dot" />
            {' '}{activeTypers.join(', ')} is typing…
          </>
        )}
      </div>

      <DMInput conversationId={activeConversation._id} />
    </div>
  );
}
