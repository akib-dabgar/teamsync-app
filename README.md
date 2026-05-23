# ⚡ TeamSync — Real-Time Team Collaboration App

> A full-stack real-time collaboration platform built with Node.js, React, Socket.io and MongoDB.

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Socket.io](https://img.shields.io/badge/Socket.io-4-010101?logo=socket.io)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-orange)

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔐 **Authentication** | Register / Login with JWT access + refresh tokens |
| 💬 **Real-Time Channels** | Create channels, send messages — delivered via Socket.io |
| 🔒 **Direct Messages** | Private 1-to-1 real-time chat |
| 🟢 **Presence System** | Online / Offline status with last seen |
| 🔔 **Notifications** | @mention detection with real-time delivery |
| 📎 **File Sharing** | Upload images, PDFs, documents (max 10MB) |
| ⌨️ **Typing Indicators** | Live typing state for channels and DMs |

---

## 🏗️ Tech Stack

### Backend
- **Node.js** + **Express** — REST API
- **Socket.io 4** — Real-time WebSocket events
- **MongoDB** + **Mongoose** — Data persistence
- **JWT** — Stateless authentication
- **Multer** — File upload handling
- **Clean Architecture** — Domain → Application → Infrastructure → Interface layers

### Frontend
- **React 18** + **Vite** — Fast dev/build tooling
- **Zustand** — Lightweight state management
- **Socket.io Client** — Real-time connection
- **Axios** — HTTP client with JWT interceptors
- **date-fns** — Message timestamp formatting

---

## 📁 Project Structure

```
teamsync-app/
├── apps/
│   ├── server/                  # Node.js + Express backend
│   │   └── src/
│   │       ├── domain/          # Business entities (User, Channel, Message)
│   │       ├── application/     # Use cases (AuthService, ChatService)
│   │       ├── infrastructure/  # DB schemas, repositories, socket server
│   │       └── interfaces/      # HTTP controllers, routes, socket handlers
│   └── client/                  # React + Vite frontend
│       └── src/
│           ├── components/      # Sidebar, ChatArea, DMArea, MessageItem...
│           ├── pages/           # LoginPage, RegisterPage, ChatPage
│           ├── store/           # Zustand stores (auth, chat, dm)
│           ├── hooks/           # useSocket hook
│           └── services/        # axios API client, socket singleton
└── docs/                        # Architecture, requirements, plans
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (free tier works)

### 1. Clone the repo
```bash
git clone https://github.com/akib-dabgar/teamsync-app.git
cd teamsync-app
```

### 2. Setup Backend
```bash
cd apps/server
npm install
cp .env.example .env
# Edit .env — add your MongoDB URI and JWT secrets
npm run dev
```

### 3. Setup Frontend
```bash
cd apps/client
npm install
cp .env.example .env
npm run dev
```

### 4. Open
```
http://localhost:5173
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login → JWT tokens |
| POST | `/api/auth/refresh` | Refresh access token |
| POST | `/api/auth/logout` | Invalidate refresh token |
| GET | `/api/channels` | List all channels |
| POST | `/api/channels` | Create channel |
| GET | `/api/channels/:id/messages` | Message history |
| GET | `/api/users` | List users with presence |
| GET | `/api/notifications` | Get notifications |
| POST | `/api/upload` | Upload file |
| GET | `/api/dm` | List DM conversations |
| POST | `/api/dm/start` | Start/get DM with user |
| GET | `/api/dm/:id/messages` | DM message history |

## 🔌 Socket Events

| Event | Direction | Description |
|-------|-----------|-------------|
| `join_channel` | Client → Server | Join a channel room |
| `send_message` | Client → Server | Send channel message |
| `receive_message` | Server → Client | New channel message |
| `typing` / `stop_typing` | Client → Server | Typing indicator |
| `send_dm` | Client → Server | Send direct message |
| `receive_dm` | Server → Client | New DM received |
| `user_online` / `user_offline` | Server → Client | Presence updates |
| `notification` | Server → Client | @mention notification |

---

## 🧪 Tests

```bash
cd apps/server
npm test              # Run all tests
npm run test:coverage # With coverage report
```

**38 tests** across 10 test suites — Unit + Integration.

---

## 📄 License

MIT © [Akib Dabgar](https://github.com/akib-dabgar)
