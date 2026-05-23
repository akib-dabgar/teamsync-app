import { useChatStore } from '../store/chatStore';

export default function UsersPanel() {
  const users = useChatStore((s) => s.users);

  const online = users.filter((u) => u.status === 'online');
  const offline = users.filter((u) => u.status !== 'online');

  const UserItem = ({ user }) => (
    <div className="user-item">
      <div className="user-item-avatar" style={{ background: `hsl(${user.username?.charCodeAt(0) * 13 % 360}, 60%, 40%)` }}>
        {user.username?.[0]?.toUpperCase()}
      </div>
      <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: 13 }}>
        {user.username}
      </span>
      <span className={`presence-dot ${user.status === 'online' ? 'online' : 'offline'}`} />
    </div>
  );

  return (
    <div className="users-panel">
      <div className="users-panel-title">Members</div>
      {online.length > 0 && (
        <>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', padding: '0 8px 4px', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
            Online — {online.length}
          </div>
          {online.map((u) => <UserItem key={u._id} user={u} />)}
        </>
      )}
      {offline.length > 0 && (
        <>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', padding: '10px 8px 4px', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
            Offline — {offline.length}
          </div>
          {offline.map((u) => <UserItem key={u._id} user={u} />)}
        </>
      )}
      {users.length === 0 && (
        <div style={{ fontSize: 13, color: 'var(--text-muted)', padding: '0 8px' }}>No members yet</div>
      )}
    </div>
  );
}
