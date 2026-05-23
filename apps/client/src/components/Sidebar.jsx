import { useState, useEffect } from 'react';
import { useChatStore } from '../store/chatStore';
import { useDMStore } from '../store/dmStore';
import { useAuthStore } from '../store/authStore';
import CreateChannelModal from './CreateChannelModal';

export default function Sidebar({ onDMSelect, onChannelSelect }) {
  const channels = useChatStore((s) => s.channels);
  const activeChannel = useChatStore((s) => s.activeChannel);
  const fetchChannels = useChatStore((s) => s.fetchChannels);
  const setActiveChannel = useChatStore((s) => s.setActiveChannel);
  const users = useChatStore((s) => s.users);

  const conversations = useDMStore((s) => s.conversations);
  const activeConversation = useDMStore((s) => s.activeConversation);
  const fetchConversations = useDMStore((s) => s.fetchConversations);
  const startDM = useDMStore((s) => s.startDM);
  const setActiveConversation = useDMStore((s) => s.setActiveConversation);

  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchChannels();
    fetchConversations();
  }, []);

  const handleChannelClick = (ch) => {
    useDMStore.getState().clearActive();
    setActiveChannel(ch);
    onChannelSelect?.();
  };

  const handleDMClick = async (targetUser) => {
    if (String(targetUser._id) === String(user?._id)) return;
    const conv = await startDM(targetUser._id);
    useChatStore.getState().setActiveChannel && useChatStore.setState({ activeChannel: null, messages: [] });
    setActiveConversation(conv);
    onDMSelect?.();
  };

  const handleChannelCreated = (ch) => {
    setShowModal(false);
    if (ch) handleChannelClick(ch);
  };

  // Get other participant for each DM conversation
  const getDMName = (conv) => {
    const other = conv.participants?.find((p) => String(p._id) !== String(user?._id));
    return other?.username || 'Unknown';
  };
  const getDMStatus = (conv) => {
    const other = conv.participants?.find((p) => String(p._id) !== String(user?._id));
    return other?.status;
  };

  return (
    <>
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1>⚡ TeamSync</h1>
          <p>Real-time collaboration</p>
        </div>

        {/* Channels */}
        <div className="sidebar-section">
          <div style={{ display: 'flex', alignItems: 'center', paddingRight: 8 }}>
            <span className="sidebar-section-title">Channels</span>
            <button className="add-btn" onClick={() => setShowModal(true)} title="New channel">+</button>
          </div>
          {channels.map((ch) => (
            <div
              key={ch._id}
              className={`channel-item ${activeChannel?._id === ch._id ? 'active' : ''}`}
              onClick={() => handleChannelClick(ch)}
            >
              <span className="hash">#</span>
              <span style={{ flex: 1 }}>{ch.name}</span>
            </div>
          ))}
          {channels.length === 0 && (
            <div style={{ padding: '4px 8px', fontSize: 13, color: 'var(--text-muted)' }}>No channels yet</div>
          )}
        </div>

        {/* Direct Messages */}
        <div className="sidebar-section">
          <span className="sidebar-section-title">Direct Messages</span>
          {/* Existing DM conversations */}
          {conversations.map((conv) => {
            const name = getDMName(conv);
            const status = getDMStatus(conv);
            return (
              <div
                key={conv._id}
                className={`channel-item ${activeConversation?._id === conv._id ? 'active' : ''}`}
                onClick={() => { useChatStore.setState({ activeChannel: null, messages: [] }); setActiveConversation(conv); }}
              >
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: status === 'online' ? 'var(--success)' : 'var(--text-muted)', flexShrink: 0 }} />
                <span style={{ flex: 1 }}>{name}</span>
              </div>
            );
          })}
          {/* Click any user to start DM */}
          {users.filter((u) => String(u._id) !== String(user?._id) && !conversations.find((c) => getDMName(c) === u.username)).map((u) => (
            <div
              key={u._id}
              className="channel-item"
              onClick={() => handleDMClick(u)}
              style={{ opacity: 0.6 }}
              title={`Start DM with ${u.username}`}
            >
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: u.status === 'online' ? 'var(--success)' : 'var(--text-muted)', flexShrink: 0 }} />
              <span style={{ flex: 1 }}>{u.username}</span>
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>+</span>
            </div>
          ))}
          {users.filter((u) => String(u._id) !== String(user?._id)).length === 0 && (
            <div style={{ padding: '4px 8px', fontSize: 13, color: 'var(--text-muted)' }}>No other users yet</div>
          )}
        </div>

        {/* Current user */}
        <div className="sidebar-user">
          <div className="user-avatar">{user?.username?.[0]?.toUpperCase() || '?'}</div>
          <div className="user-info">
            <div className="name">{user?.username || 'Me'}</div>
            <div className="status">● Online</div>
          </div>
          <button className="btn btn-ghost" onClick={logout} title="Sign out" style={{ padding: '6px', fontSize: 16, color: 'var(--text-muted)' }}>↩</button>
        </div>
      </aside>

      {showModal && <CreateChannelModal onClose={handleChannelCreated} />}
    </>
  );
}
