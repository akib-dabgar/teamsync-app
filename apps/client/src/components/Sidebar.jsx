import { useState, useEffect } from 'react';
import { useChatStore } from '../store/chatStore';
import { useAuthStore } from '../store/authStore';
import CreateChannelModal from './CreateChannelModal';

export default function Sidebar() {
  const channels = useChatStore((s) => s.channels);
  const activeChannel = useChatStore((s) => s.activeChannel);
  const fetchChannels = useChatStore((s) => s.fetchChannels);
  const setActiveChannel = useChatStore((s) => s.setActiveChannel);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => { fetchChannels(); }, []);

  const handleChannelCreated = (ch) => {
    setShowModal(false);
    if (ch) setActiveChannel(ch);
  };

  return (
    <>
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1>⚡ TeamSync</h1>
          <p>Real-time collaboration</p>
        </div>

        <div className="sidebar-section">
          <div style={{ display: 'flex', alignItems: 'center', paddingRight: 8 }}>
            <span className="sidebar-section-title">Channels</span>
            <button className="add-btn" onClick={() => setShowModal(true)} title="New channel">+</button>
          </div>
          {channels.map((ch) => (
            <div
              key={ch._id}
              className={`channel-item ${activeChannel?._id === ch._id ? 'active' : ''}`}
              onClick={() => setActiveChannel(ch)}
            >
              <span className="hash">#</span>
              <span>{ch.name}</span>
            </div>
          ))}
          {channels.length === 0 && (
            <div style={{ padding: '8px', fontSize: 13, color: 'var(--text-muted)' }}>
              No channels yet — create one!
            </div>
          )}
        </div>

        <div className="sidebar-user">
          <div className="user-avatar">
            {user?.username?.[0]?.toUpperCase() || '?'}
          </div>
          <div className="user-info">
            <div className="name">{user?.username || 'Me'}</div>
            <div className="status">● Online</div>
          </div>
          <button className="btn btn-ghost" onClick={logout} title="Sign out" style={{ padding: '6px', fontSize: 16, color: 'var(--text-muted)' }}>
            ↩
          </button>
        </div>
      </aside>

      {showModal && <CreateChannelModal onClose={handleChannelCreated} />}
    </>
  );
}
