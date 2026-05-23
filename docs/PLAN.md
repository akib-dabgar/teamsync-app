# Master Implementation Plan — Team Collaboration App

## Agentic Workflow Instructions

> This project uses the **Superpowers** agentic workflow.  
> Each phase has its own detailed plan in `docs/superpowers/plans/`.  
> **Use subagent-driven-development to execute each plan.**

---

## Phases

| Phase | Feature | Plan File | Status |
|-------|---------|-----------|--------|
| 1 | Authentication (JWT) | `2026-05-06-phase-1-auth.md` | ✅ Done |
| 2 | Real-Time Chat | `2026-05-06-phase-2-chat.md` | ✅ Done |
| 3 | User Presence (backend socket) | `2026-05-06-phase-3-presence.md` | ⏳ Pending |
| 4 | Notifications | `2026-05-06-phase-4-notifications.md` | ⏳ Pending |
| 5 | File Sharing | `2026-05-06-phase-5-files.md` | ⏳ Pending |
| 6 | React Frontend | `2026-05-06-phase-6-frontend.md` | ⏳ Pending |

---

## Execution Order (strict — each phase depends on the previous)

```
Phase 1 (Auth) → Phase 2 (Chat) → Phase 3 (Presence) → Phase 4 (Notifications) → Phase 5 (Files) → Phase 6 (Frontend)
```

---

## How to Execute a Phase (Agentic Workflow)

1. Read the plan file for the current phase
2. Say: "I'm using subagent-driven-development to execute this plan"
3. Extract all tasks with full text
4. Dispatch implementer subagent per task
5. After each: spec review → quality review → mark complete
6. Move to next phase

---

## Quick Commands

```bash
# Start server in dev mode
cd apps/server && npm run dev

# Run backend tests
cd apps/server && npm test

# Run frontend dev server
cd apps/client && npm run dev

# Run all tests
npm run test:all  (from root)
```
