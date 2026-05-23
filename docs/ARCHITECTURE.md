# Architecture — Real-Time Team Collaboration App

## System Overview

This is a monorepo with two apps:
- **`apps/server`** — Node.js backend (Express + Socket.io + MongoDB)
- **`apps/client`** — React frontend (Vite + Redux Toolkit + socket.io-client)

## Clean Architecture

Every layer has one job and depends only on the layer beneath it.

```
┌────────────────────────────────────────────────────────┐
│  Interfaces (HTTP Controllers + Socket Event Handlers) │
│  → Accepts input, calls application layer, returns     │
│    HTTP responses or emits Socket events               │
├────────────────────────────────────────────────────────┤
│  Application (Use Cases / Services)                    │
│  → Orchestrates domain entities + repositories         │
│  → AuthService, ChatService, NotificationService       │
├────────────────────────────────────────────────────────┤
│  Domain (Entities + Business Rules)                    │
│  → Pure JS classes/functions, NO frameworks            │
│  → User, Message, Channel, Notification entities       │
├────────────────────────────────────────────────────────┤
│  Infrastructure (MongoDB, Socket.io server, Multer)    │
│  → Implements repository interfaces from domain        │
│  → MongoUserRepository, SocketServer, FileStorage      │
└────────────────────────────────────────────────────────┘
```

**Golden Rule:** Domain and Application layers have ZERO imports from infrastructure.

## Event-Driven Flow (Socket.io)

```
Client                          Server
  │                               │
  │── connect (JWT in auth) ──→   │  authenticate socket
  │                               │  emit user_online to all
  │── join_channel ──────────→    │  socket.join(channelId)
  │── send_message ──────────→    │  save to DB
  │                               │── receive_message → room
  │← receive_message ────────     │
  │── typing ────────────────→    │── user_typing → room
  │── disconnect ────────────     │  update last_seen
  │                               │── user_offline → all
```

## Database Design (MongoDB)

Collections: `users`, `channels`, `messages`, `notifications`

Foreign keys use ObjectId references. Indexed fields:
- `messages.channelId` (find messages by channel)
- `messages.createdAt` (pagination sort)
- `notifications.userId` (find notifications for user)
- `users.email` (login lookup, unique)

## JWT Strategy

- **Access Token:** 15 minutes, used in `Authorization: Bearer <token>` header
- **Refresh Token:** 7 days, stored as bcrypt hash in DB, sent as HttpOnly cookie
- **Socket Auth:** Access token sent in socket handshake `auth.token` field

## File Upload Flow

```
Client → POST /api/messages/upload (multipart/form-data)
       → Multer validates size + MIME type
       → Saves file to /uploads/ directory (or Cloudinary)
       → Returns { url, fileName, fileType }
       → Client then sends send_message event with type: 'file'
```

## Deployment Architecture

```
Browser → Vercel/Netlify (React static build)
              │ HTTPS
              ▼
        Render/Railway (Node.js server)
              │
        MongoDB Atlas (free tier M0)
```

CORS configured to accept only the frontend origin.
