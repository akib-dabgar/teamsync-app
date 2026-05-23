# Requirements — Real-Time Team Collaboration App

## MVP Feature Breakdown

### Phase 1: Authentication
- [ ] User registration (email, username, password)
- [ ] User login → JWT access token + refresh token
- [ ] Token refresh endpoint
- [ ] Logout (server-side refresh token invalidation)
- [ ] Auth middleware protecting all private routes
- [ ] Auth middleware for Socket.io handshake

### Phase 2: Real-Time Chat
- [ ] Create public channels
- [ ] List available channels
- [ ] Join a channel
- [ ] Send text messages to a channel (via Socket.io)
- [ ] Receive messages in real-time
- [ ] Load message history (paginated)
- [ ] Direct Messages (1:1 between users)
- [ ] Typing indicators

### Phase 3: User Presence
- [ ] Mark user online on socket connect
- [ ] Mark user offline + save last_seen on socket disconnect
- [ ] Broadcast presence changes to all connected clients
- [ ] Display online/offline status in UI

### Phase 4: Notifications
- [ ] Detect @mention in messages
- [ ] Create notification record in DB
- [ ] Deliver notification via Socket.io in real-time
- [ ] Mark notifications as read
- [ ] Unread count badge in UI

### Phase 5: File Sharing
- [ ] File upload endpoint (multipart/form-data)
- [ ] Validate file type (images, pdf, docx) + size (max 10MB)
- [ ] Store file and return URL
- [ ] Send file message type through chat
- [ ] Render image previews in chat UI

## Non-Functional Requirements
- Response time < 200ms for API calls
- Socket message delivery < 100ms on local network
- Passwords never stored in plain text
- All secrets in environment variables (.env)
- Code coverage > 70% for backend

## Out of Scope (v1)
- Voice/video calls
- Message reactions/emoji
- Message editing/deletion
- Threads/replies
- Email notifications
- Mobile native app
