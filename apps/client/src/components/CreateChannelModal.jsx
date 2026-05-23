import { useState } from 'react';
import { useChatStore } from '../store/chatStore';
import api from '../services/api';

export default function CreateChannelModal({ onClose }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const createChannel = useChatStore((s) => s.createChannel);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const ch = await createChannel(name.toLowerCase().replace(/\s+/g, '-'), description);
      onClose(ch);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create channel');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <h2>Create Channel</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {error && <div className="auth-error">{error}</div>}
          <div className="form-group">
            <label>Channel name</label>
            <input className="input" placeholder="e.g. general" value={name} onChange={e => setName(e.target.value)} required minLength={2} autoFocus />
          </div>
          <div className="form-group">
            <label>Description (optional)</label>
            <input className="input" placeholder="What's this channel about?" value={description} onChange={e => setDescription(e.target.value)} />
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={() => onClose()}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Creating…' : 'Create Channel'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
