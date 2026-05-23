# Agent Instructions — Team Collaboration App

## Project Context

Real-Time Team Collaboration App built with **Node.js + Socket.io + React**.  
Follows **Clean Architecture**: Domain → Application → Infrastructure → Interfaces.

## Agentic Workflow Rules

1. **ALWAYS read the relevant plan file** before implementing any task
   - Plans are in `docs/superpowers/plans/`
2. **Follow TDD**: Write failing test FIRST, then implement, then verify passing
3. **Commit after every task** using the commit message format in `docs/SKILLS.md`
4. **No business logic in controllers** — use service/use-case layer
5. **Validate all inputs** at the interface layer (Joi schemas)
6. **Never hardcode secrets** — use `src/config/env.js`

## Key Files to Read First

- `docs/ARCHITECTURE.md` — System design & layer rules
- `docs/REQUIREMENTS.md` — Feature checklist
- `docs/SKILLS.md` — Coding standards & testing rules
- `docs/superpowers/specs/2026-05-06-team-collab-design.md` — Full design spec

## Running Tests

```bash
cd apps/server && npm test
cd apps/client && npm test
```

## Socket Event Reference

See `docs/ARCHITECTURE.md` → "Event-Driven Flow" section for complete socket event list.

## When Stuck

1. Check if the blocker is a missing env var → update `.env.example`
2. Check if a repository method is missing → add it to `UserRepository.js`
3. Check the design spec for the intended behavior
4. Report as BLOCKED with a specific description
