# Tasks: Phase II Full-Stack Web App

## Phase 1: Setup

- [x] T001 Create monorepo directory structure: `frontend/`, `backend/`, and initial `docker-compose.yml` for local Postgres.
- [x] T002 Initialize `backend/` with `pyproject.toml` including `fastapi`, `uvicorn`, `sqlmodel`, `psycopg2-binary`, `alembic`, `passlib`, `python-jose`, `python-multipart`, `pytest`, `pytest-cov`.
- [x] T003 Initialize `frontend/` with a new Next.js project using TypeScript and Tailwind CSS.
- [x] T004 Create root `.env` file for `DATABASE_URL` and `BETTER_AUTH_SECRET`.
- [x] T005 Update `.gitignore` to include `.env`, `__pycache__`, `.pytest_cache`, `.venv`, `node_modules`, `.next`, `dist`.

## Phase 2: Foundational Components (Database & Models)

- [x] T006 Implement database connection and session management in `backend/database.py`.
- [x] T007 Define `User` SQLModel in `backend/models.py` with `id`, `email`, `hashed_password`, `created_at` fields.
- [x] T008 Define `Task` SQLModel in `backend/models.py` with `id`, `user_id`, `title`, `description`, `completed`, `created_at` fields, and relationship to `User`.
- [x] T009 Set up Alembic in `backend/` and generate the initial migration for `User` and `Task` tables.
- [x] T010 Implement basic CRUD operations for `Task` in `backend/services/task_service.py` (initially without user ID filtering, to be added later).
- [x] T011 Create `backend/tests/test_models.py` for unit tests of `User` and `Task` SQLModels.
- [x] T012 Create `backend/tests/test_services.py` for unit tests of `task_service` CRUD operations.

## Phase 3: User Story 1 - Secure Access [US1]

**Goal**: As a user, I want to create an account and log in securely so that my tasks are private and only accessible to me.
**Independent Test**: Attempt to access `/dashboard` without logging in (should redirect/fail). Then create an account, log in, and verify access is granted.

- [x] T013 Implement password hashing utility in `backend/auth.py` using `passlib`.
- [x] T014 Implement JWT token creation/validation in `backend/auth.py` using `python-jose`.
- [x] T015 Implement `register_user` and `authenticate_user` functions in `backend/services/auth_service.py`.
- [x] T016 Create `POST /api/auth/register` endpoint in `backend/routes/auth.py` to register new users.
- [x] T017 Create `POST /api/auth/login` endpoint in `backend/routes/auth.py` to authenticate users and return JWT.
- [x] T018 Implement `get_current_user` FastAPI dependency in `backend/auth.py` for JWT verification middleware.
- [x] T019 Create `backend/tests/test_auth.py` for authentication endpoints (register, login, JWT validation).
- [x] T020 Create `frontend/app/signup/page.tsx` for user registration.
- [x] T021 Create `frontend/app/login/page.tsx` for user login.
- [x] T022 Create frontend authentication context/hooks to manage JWT token storage and user state.
- [x] T023 Implement `frontend/lib/api.ts` for centralized API client, including attaching JWT to requests.
- [x] T024 Implement client-side redirection for unauthenticated access to protected routes in `frontend/`.
- [x] T025 Create `frontend/tests/auth.test.ts` for testing signup/login UI and client-side auth flow.

## Phase 4: User Story 2 - Personal Task Dashboard [US2]

**Goal**: As a logged-in user, I want to see and manage only my own tasks on a web dashboard so that I can organize my work efficiently.
**Independent Test**: Create two users (User A and User B). Add tasks for User A. Login as User B and verify User A's tasks are NOT visible.

- [x] T026 Refactor `backend/services/task_service.py` functions to accept `current_user_id` and filter all task queries by it.
- [x] T027 Create `GET /api/tasks` endpoint in `backend/routes/tasks.py` to list tasks for the authenticated user.
- [x] T028 Create `POST /api/tasks` endpoint in `backend/routes/tasks.py` to create a new task for the authenticated user.
- [x] T029 Create `DELETE /api/tasks/{task_id}` endpoint in `backend/routes/tasks.py` to delete a task for the authenticated user.
- [x] T030 Create `GET /api/tasks/{task_id}` endpoint in `backend/routes/tasks.py` to get a single task for the authenticated user.
- [x] T031 Create `frontend/app/dashboard/page.tsx` to display tasks and a form for adding new tasks.
- [x] T032 Create `frontend/components/TaskList.tsx` and `frontend/components/TaskForm.tsx`.
- [x] T033 Implement frontend logic to fetch and display tasks on dashboard load, and submit new tasks.
- [x] T034 Add integration tests in `backend/tests/test_tasks.py` covering user isolation for all task CRUD operations.
- [x] T035 Create `frontend/tests/dashboard.test.ts` for testing TaskList and TaskForm components.

## Phase 5: User Story 3 - Task Status Management [US3]

**Goal**: As a user, I want to mark tasks as complete or incomplete directly from the list so I can track my progress visually.
**Independent Test**: Click the checkbox on a task item in the UI and verify the visual state updates and persists after page reload.

- [x] T036 Implement `PATCH /api/tasks/{task_id}` endpoint in `backend/routes/tasks.py` to toggle task completion status for the authenticated user.
- [x] T037 Create `frontend/components/TaskItem.tsx` to display an individual task with a checkbox for completion.
- [x] T038 Integrate `TaskItem.tsx` into `TaskList.tsx` and implement state updates on checkbox toggle.
- [x] T039 Add integration tests in `backend/tests/test_tasks.py` for toggling task completion.
- [x] T040 Add `frontend/tests/task_item.test.ts` for testing `TaskItem` component's state and interaction.

## Phase 6: Error Handling & Edge Cases

- [x] T041 Implement global exception handling middleware in `backend/main.py` to return consistent error responses (400, 401, 403, 404, 500).
- [x] T042 Implement frontend error display for API errors (e.g., toast notifications).
- [x] T043 Add tests to `backend/tests/test_auth.py` and `backend/tests/test_tasks.py` for edge cases (duplicate email, non-existent task ID, etc.).
- [x] T044 Add tests to `frontend/tests/api_client.test.ts` to mock API errors and verify frontend's handling.

## Phase 7: Polish & Cross-Cutting Concerns

- [ ] T045 Update `README.md` with setup, run, and test instructions for the monorepo, including local Postgres with `docker-compose`.
- [x] T046 Ensure 80%+ code coverage for `backend/` business logic and 70%+ for `frontend/` components.
- [x] T047 Run `ruff check --fix backend/` and `black backend/` for backend code.
- [x] T048 Run `eslint --fix frontend/` and `prettier --write frontend/` for frontend code.

## Dependencies

- Phase 1: Setup → Phase 2: Foundational Components
- Phase 2: Foundational Components → Phase 3: User Story 1
- Phase 3: User Story 1 → Phase 4: User Story 2
- Phase 4: User Story 2 → Phase 5: User Story 3
- Phase 5: User Story 3 → Phase 6: Error Handling & Edge Cases
- Phase 6: Error Handling & Edge Cases → Phase 7: Polish & Cross-Cutting Concerns

## Parallel Execution Opportunities

- **Backend and Frontend setup** (T002, T003) can be started in parallel.
- **Backend Auth endpoints** (T013-T018) can be developed alongside **Frontend Auth components** (T020-T022).
- **Backend Task CRUD** (T027-T030) can be developed once authentication is in place, in parallel with **Frontend Task UI components** (T031-T033).
- **Tests** (e.g., T019, T025, T034, T035, T039, T040, T043, T044) are highly parallelizable with their respective implementation tasks.

## Implementation Strategy

The implementation will follow a feature-by-feature approach, prioritizing authentication and user isolation, then core task management, and finally status management. Each user story will aim for independent testability. Error handling will be implemented incrementally with the features, then consolidated. The final phase will focus on quality metrics and documentation.
