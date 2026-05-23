# Development Skills & Standards

## Core Development Rules

1. **TDD (Test-Driven Development)** — Write the failing test BEFORE writing implementation code
2. **YAGNI** — You Aren't Gonna Need It. Build only what the spec asks for
3. **DRY** — Don't Repeat Yourself. Extract shared logic into utilities/services
4. **Clean Architecture** — No business logic in controllers. Use services/use-cases
5. **Frequent commits** — Commit after every completed task step, not at end of day

## Coding Standards

### Backend (Node.js)
- Use `async/await` not callbacks or `.then()` chaining
- All route handlers wrapped in `try/catch` or use an `asyncHandler` wrapper
- Validate ALL incoming data (Joi schemas) before reaching service layer
- Environment variables via `process.env` — never hardcode secrets
- Use `const` by default, `let` when reassignment needed, never `var`

### Frontend (React)
- Functional components only, no class components
- Custom hooks for all socket and API logic (e.g., `useSocket`, `useAuth`)
- Redux for global state (auth, messages, channels, presence, notifications)
- Local state (`useState`) only for UI-only concerns (modal open, form input)

## Testing Standards

### Backend
- Framework: Jest + Supertest
- Unit tests: test service layer with mocked repositories
- Integration tests: test HTTP endpoints with in-memory MongoDB (mongodb-memory-server)
- Test files alongside source: `src/application/auth/authService.test.js`
- Coverage target: > 70%

### Frontend  
- Framework: Vitest + React Testing Library
- Test user interactions, not implementation details
- Mock socket.io-client and axios in tests

## Systematic Debugging (when things break)

1. **Reproduce** — Write a failing test that demonstrates the bug
2. **Isolate** — Which layer is broken? Domain / Application / Infrastructure / Interface?
3. **Hypothesize** — What's the most likely cause?
4. **Verify** — Add a `console.log` or debugger to confirm hypothesis
5. **Fix** — Make the minimal change to fix it
6. **Verify fix** — Run the failing test again; it must now pass
7. **Cleanup** — Remove debug logs, commit

## Git Workflow

```bash
# Feature branches
git checkout -b feat/phase-1-auth
git checkout -b feat/phase-2-chat
git checkout -b feat/phase-3-presence
git checkout -b feat/phase-4-notifications
git checkout -b feat/phase-5-files

# Commit format
feat: add JWT login endpoint
test: add auth service unit tests
fix: handle expired refresh token edge case
refactor: extract token generation to helper
docs: update API endpoints in README
```

## Verification Before Completion Checklist

For every feature before marking complete:
- [ ] All tests pass (`npm test`)
- [ ] No `console.log` left in production code
- [ ] `.env.example` updated with any new env vars
- [ ] API endpoint documented in REQUIREMENTS.md
- [ ] Function and file complexity is reasonable (< 50 lines per function)
- [ ] Error cases handled (invalid input, DB failure, unauthorized)
