import { useState, useRef, useCallback } from 'react';
import { useChatStore } from '../store/chatStore';
import { getSocket } from '../services/socket';
import api from '../services/api';

export default function MessageInput({ channelId }) {
  const [content, setContent] = useState('');
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef();
  const typingRef = useRef(false);
  const typingTimer = useRef();
  const sendMessage = useChatStore((s) => s.sendMessage);

  const handleSend = (e) => {
    e?.preventDefault();
    if (!content.trim()) return;
    sendMessage(content.trim());
    setContent('');
    // stop typing
    clearTimeout(typingTimer.current);
    if (typingRef.current) {
      getSocket()?.emit('stop_typing', { channelId });
      typingRef.current = false;
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleChange = (e) => {
    setContent(e.target.value);
    if (!typingRef.current) {
      getSocket()?.emit('typing', { channelId });
      typingRef.current = true;
    }
    clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => {
      getSocket()?.emit('stop_typing', { channelId });
      typingRef.current = false;
    }, 2000);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const form = new FormData();
      form.append('file', file);
      const res = await api.post('/api/upload', form, { headers: { 'Content-Type': 'multipart/form-data' } });
      sendMessage(res.data.url, 'file', res.data.fileName);
    } catch (err) {
      alert(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="message-input-area">
      <div className="message-input-wrapper">
        <textarea
          className="message-input"
          rows={1}
          placeholder={`Message #${channelId ? '...' : 'channel'}`}
          value={content}
          onChange={handleChange}
          onKeyDown={handleKey}
          style={{ maxHeight: 120, overflowY: 'auto' }}
        />
        <input ref={fileRef} type="file" style={{ display: 'none' }} onChange={handleFileUpload} accept="image/*,.pdf,.doc,.docx" />
        <button className="upload-btn" onClick={() => fileRef.current?.click()} disabled={uploading} title="Attach file">
          {uploading ? '⏳' : '📎'}
        </button>
        <button className="send-btn" onClick={handleSend} disabled={!content.trim() && !uploading}>
          ➤
        </button>
      </div>
    </div>
  );
}
