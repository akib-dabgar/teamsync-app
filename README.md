# Team Collaboration App — Real-Time Chat Platform

A Slack-lite real-time team collaboration app built with **Node.js + Socket.io + React**, following **Clean Architecture**.

## Features

- 💬 Real-time chat (channels + DMs)
- 🟢 Online/offline presence
- 🔔 Mention notifications
- 📎 File sharing
- 🔐 JWT authentication

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Node.js + Express + Socket.io |
| Database | MongoDB Atlas |
| Auth | JWT (access + refresh tokens) |
| Frontend | React + Vite + Redux Toolkit |
| Testing | Jest + Supertest + Vitest |

## Project Structure

```
proejct/
├── apps/
│   ├── server/     # Node.js backend (Clean Architecture)
│   └── client/     # React frontend
├── docs/
│   ├── ARCHITECTURE.md
│   ├── REQUIREMENTS.md
│   ├── SKILLS.md
│   ├── PLAN.md
│   └── superpowers/
│       ├── specs/   # Design specs
│       └── plans/   # Implementation plans (per phase)
└── docker-compose.yml
```

## Getting Started

```bash
# 1. Clone and install
cd apps/server && npm install
cd ../client && npm install

# 2. Setup environment
cp apps/server/.env.example apps/server/.env
# Fill in: MONGODB_URI, JWT_ACCESS_SECRET, JWT_REFRESH_SECRET

# 3. Run backend
cd apps/server && npm run dev

# 4. Run frontend
cd apps/client && npm run dev
```

## Architecture

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for full system design.

This project uses **Clean Architecture**:
- **Domain** — Pure business logic (entities)
- **Application** — Use cases / services
- **Infrastructure** — MongoDB, Socket.io, file storage  
- **Interfaces** — HTTP controllers + socket event handlers

## Agentic AI Workflow

This project was built using the **Superpowers** agentic methodology:
- Design → Spec → Plan → Subagent execution
- TDD on every task
- Spec compliance + code quality review after each task

See `docs/superpowers/` for all design specs and implementation plans.
