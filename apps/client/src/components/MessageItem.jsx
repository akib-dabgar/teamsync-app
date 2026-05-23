import { formatDistanceToNow } from 'date-fns';

export default function MessageItem({ message }) {
  const sender = message.senderId;
  const username = typeof sender === 'object' ? sender.username : 'Unknown';
  const initial = username[0]?.toUpperCase();
  const time = message.createdAt
    ? formatDistanceToNow(new Date(message.createdAt), { addSuffix: true })
    : '';

  return (
    <div className="message-group">
      <div className="msg-avatar" style={{ background: `hsl(${username.charCodeAt(0) * 13 % 360}, 60%, 45%)` }}>
        {initial}
      </div>
      <div className="msg-body">
        <div className="msg-meta">
          <span className="msg-author">{username}</span>
          <span className="msg-time">{time}</span>
        </div>
        {message.type === 'file' ? (
          <div className="msg-content">
            📎 <a href={`${import.meta.env.VITE_API_URL}${message.content}`} target="_blank" rel="noreferrer" style={{ color: 'var(--accent)' }}>
              {message.fileName || 'File'}
            </a>
          </div>
        ) : (
          <div className="msg-content">{message.content}</div>
        )}
      </div>
    </div>
  );
}
