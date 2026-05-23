# Real-Time Team Collaboration App — Design Spec

**Date:** 2026-05-06  
**Status:** Approved  
**Author:** Agentic AI + User Collaboration

---

## Overview

A real-time team collaboration app (Slack-lite) that allows teams to communicate via channels & DMs, share files, and see each other's online/offline presence. Built with Clean Architecture so every layer is independently testable and interview-ready.

---

## Architecture

### Clean Architecture Layers

```
┌─────────────────────────────────────────┐
│           Interfaces Layer              │  ← HTTP REST + Socket.io events
├─────────────────────────────────────────┤
│          Application Layer             │  ← Use-cases / Services
├─────────────────────────────────────────┤
│            Domain Layer                │  ← Entities + Business Rules
├─────────────────────────────────────────┤
│        Infrastructure Layer            │  ← MongoDB, Socket.io, Storage
└─────────────────────────────────────────┘
```

**Rule:** Dependencies point inward only. Domain knows nothing about databases or sockets.

### System Topology

```
Browser (React)
    │  HTTP REST (JWT in header)
    │  WebSocket (Socket.io, JWT in handshake)
    ▼
Node.js + Express + Socket.io
    │
    ├── MongoDB Atlas   (users, messages, channels, files)
    └── Cloudinary/Local (file uploads)
```

---

## Features & Scope

### Phase 1: Authentication (JWT)
- Register with email + password
- Login → returns `accessToken` (15min) + `refreshToken` (7d)
- Refresh token endpoint
- Logout (invalidate refresh token)
- Middleware: protect all routes & socket connections

### Phase 2: Real-Time Chat (Socket.io)
- Create channels (public rooms)
- Direct Messages (1:1)
- Send/receive messages in real-time
- Message history (paginated, 50/page)
- Typing indicators (`typing` / `stop_typing` events)

### Phase 3: User Presence
- Track `online` / `offline` status via socket connect/disconnect
- `last_seen` timestamp stored on disconnect
- Emit `user_online` / `user_offline` events to all connected clients

### Phase 4: Notifications
- In-app notification when mentioned (`@username`)
- Unread message badge count
- Real-time delivery via Socket.io

### Phase 5: File Sharing
- Upload files (images, docs) via REST endpoint (multer)
- File message type in chat
- Max 10MB per file

---

## Data Models (MongoDB)

### User
```js
{
  _id, email, passwordHash,
  username, avatar,
  status: 'online' | 'offline',
  last_seen: Date,
  refreshTokenHash: String,
  createdAt, updatedAt
}
```

### Channel
```js
{
  _id, name, description,
  members: [userId],
  createdBy: userId,
  isPrivate: Boolean,
  createdAt
}
```

### Message
```js
{
  _id, channelId, senderId,
  type: 'text' | 'file',
  content: String,        // text or file URL
  fileName: String,       // if file
  readBy: [userId],
  createdAt
}
```

### Notification
```js
{
  _id, userId, type: 'mention' | 'message',
  messageId, channelId,
  read: Boolean,
  createdAt
}
```

---

## Socket.io Event Architecture

### Client → Server
| Event | Payload | Action |
|-------|---------|--------|
| `join_channel` | `{ channelId }` | Join socket room |
| `leave_channel` | `{ channelId }` | Leave socket room |
| `send_message` | `{ channelId, content, type }` | Save + broadcast |
| `typing` | `{ channelId }` | Broadcast to room |
| `stop_typing` | `{ channelId }` | Broadcast to room |
| `mark_read` | `{ channelId }` | Update readBy |

### Server → Client
| Event | Payload | Trigger |
|-------|---------|---------|
| `receive_message` | `{ message }` | New message in room |
| `user_online` | `{ userId }` | Socket connect |
| `user_offline` | `{ userId, last_seen }` | Socket disconnect |
| `user_typing` | `{ userId, channelId }` | Typing event |
| `notification` | `{ notification }` | Mention detected |

---

## REST API Endpoints

### Auth
```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/refresh
POST /api/auth/logout
```

### Channels
```
GET    /api/channels
POST   /api/channels
GET    /api/channels/:id/messages?page=1
POST   /api/channels/:id/join
```

### Messages
```
POST   /api/messages           (create, triggers socket)
POST   /api/messages/upload    (file upload)
```

### Users
```
GET    /api/users              (list with presence)
GET    /api/users/:id
PATCH  /api/users/me
```

### Notifications
```
GET    /api/notifications
PATCH  /api/notifications/:id/read
PATCH  /api/notifications/read-all
```

---

## Error Handling

- All errors return `{ success: false, message: string, code: string }`
- HTTP errors: 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 500 Internal Server Error
- Socket errors: emit `error` event to sender only

---

## Security

- Passwords hashed with bcrypt (rounds: 12)
- JWT secret in env variables, never hardcoded
- Refresh tokens stored as hash in DB
- File uploads: validate MIME type + size before save
- Rate limiting on auth endpoints (express-rate-limit)

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend runtime | Node.js 20 LTS |
| HTTP framework | Express 5 |
| WebSocket | Socket.io 4 |
| Database | MongoDB Atlas (Mongoose ODM) |
| Auth | JWT (jsonwebtoken) + bcrypt |
| File upload | Multer |
| Validation | Joi |
| Frontend | React 18 + Vite |
| State management | Redux Toolkit |
| HTTP client | Axios |
| Socket client | socket.io-client |
| Styling | CSS Modules |
| Testing (server) | Jest + Supertest |
| Testing (client) | Vitest + React Testing Library |

---

## Folder Structure

```
proejct/
├── apps/
│   ├── server/
│   │   ├── src/
│   │   │   ├── domain/           # Entities + pure business logic
│   │   │   │   ├── user/
│   │   │   │   ├── message/
│   │   │   │   └── chat/
│   │   │   ├── application/      # Use cases (services)
│   │   │   │   ├── auth/
│   │   │   │   ├── chat/
│   │   │   │   ├── notification/
│   │   │   │   └── presence/
│   │   │   ├── infrastructure/   # DB, Socket.io, file storage
│   │   │   │   ├── database/
│   │   │   │   ├── socket/
│   │   │   │   ├── repositories/
│   │   │   │   └── storage/
│   │   │   ├── interfaces/       # HTTP controllers + socket handlers
│   │   │   │   ├── http/
│   │   │   │   └── socket/
│   │   │   ├── config/
│   │   │   ├── middleware/
│   │   │   └── app.js
│   │   ├── tests/
│   │   └── package.json
│   └── client/
│       ├── src/
│       │   ├── components/
│       │   ├── pages/
│       │   ├── hooks/
│       │   ├── services/
│       │   ├── store/
│       │   └── utils/
│       └── package.json
├── docs/
│   ├── superpowers/
│   │   ├── specs/
│   │   └── plans/
│   ├── ARCHITECTURE.md
│   ├── REQUIREMENTS.md
│   ├── SKILLS.md
│   └── PLAN.md
├── docker-compose.yml
└── README.md
```
