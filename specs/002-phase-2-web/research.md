# Research: Phase II Full-Stack Web App

## Decisions

### 1. Repository Structure
**Decision**: Monorepo with `frontend/` and `backend/` directories.
**Rationale**: 
- Constitution Section 5.3 mandates this structure.
- Keeps frontend (Next.js) and backend (FastAPI) close for coordinated updates during the hackathon.
- Simplifies dependency management and "single commit" feature implementations.
**Structure**:
```
/
├── frontend/ (Next.js)
├── backend/ (FastAPI)
├── docker-compose.yml
└── README.md
```

### 2. Authentication Flow
**Decision**: Better Auth (Frontend) + JWT Verification (Backend).
**Rationale**:
- **Better Auth** handles the UI (forms), client-side state, and token issuance.
- **Backend** treats the token as a stateless JWT. It validates the signature using `BETTER_AUTH_SECRET` and extracts the `user_id`.
- This avoids complex session management on the backend (keeping it stateless for Phase III/IV/V).
- **Middleware**: A FastAPI dependency `get_current_user` will intercept every request, check `Authorization: Bearer ...`, and raise 401 if invalid.

### 3. API Client Architecture
**Decision**: Centralized Typed API Client (`frontend/lib/api.ts`).
**Rationale**:
- Prevents scatter-shot `fetch` calls across components.
- Central place to inject the `Authorization` header from the auth hook.
- Central place to handle global errors (401 -> redirect to login).
- Type safety: Interfaces shared/mirrored from backend Pydantic models.

### 4. Database Schema
**Decision**: Relational Schema with Foreign Keys.
**Rationale**:
- **Users Table**: Managed by Better Auth (or a custom wrapper around it), identified by UUID.
- **Tasks Table**: `user_id` FK is critical for the "User Isolation" requirement.
- **Cascades**: `ON DELETE CASCADE` ensures if a user is deleted, their tasks don't become orphans (Constitution 3.3).
**Schema**:
- `users`: `id` (UUID, PK), `email`, `password_hash`, `created_at`
- `tasks`: `id` (Serial, PK), `user_id` (UUID, FK), `title`, `description`, `completed`, `created_at`

### 5. Frontend State Management
**Decision**: React Context + Hooks.
**Rationale**:
- Sufficient for the complexity of Phase II (Auth state + Todo list).
- Avoids Redux boilerplate (Constitution 3.4 recommends Context for Phase II-III).
- `useTasks` hook will wrap the `api.ts` client and manage the local list state (optimistic updates optional but nice).
