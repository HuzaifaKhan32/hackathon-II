# Tasks: Phase I Console App

## Phase 1: Setup

- [x] T001 Create base project directory structure: `src/todo/`, `tests/`
- [x] T002 Create `pyproject.toml` with `uv`, `pytest`, `pydantic` dependencies, and basic project metadata (`name`, `version`, `tool.uv.dev-dependencies`).
- [x] T003 Create `src/todo/__init__.py` and `tests/__init__.py` to mark as Python packages.
- [x] T004 Create empty `src/todo/models.py`, `src/todo/service.py`, `src/todo/main.py` files.
- [x] T005 Create empty `tests/test_models.py`, `tests/test_service.py` files.

## Phase 2: Foundational Components (Task Model)

- [x] T006 Implement `Task` Pydantic model in `src/todo/models.py` with fields: `id` (int), `title` (str), `description` (str), `status` (str, Enum), `created_at` (datetime). Apply validation constraints (title length, description length).
- [x] T007 Implement auto-incrementing ID logic for `Task` creation (e.g., a static counter or factory function).
- [x] T008 Implement initial unit tests for `Task` model in `tests/test_models.py` covering:
    - Valid task creation.
    - Title length validation (min 1, max 200).
    - Description length validation (max 1000).
    - Status enum validation.

## Phase 3: User Story 1 - Core Task Management [US1]

**Goal**: As a user, I want to add new tasks and view my list so that I can track what I need to do.
**Independent Test**: Launch app, add "Test Task", list tasks, verify "Test Task" appears.

- [x] T009 Implement `add_task(title: str, description: Optional[str]) -> Task` in `src/todo/service.py`. This function should create and store a new `Task` instance.
- [x] T010 Implement `list_tasks() -> List[Task]` in `src/todo/service.py`. This function should return all stored `Task` instances.
- [x] T011 Implement unit tests for `add_task` in `tests/test_service.py` covering:
    - Adding a task with title only.
    - Adding a task with title and description.
    - Auto-ID generation.
    - Title validation (empty, whitespace, too long).
- [x] T012 Implement unit tests for `list_tasks` in `tests/test_service.py` covering:
    - Listing when no tasks exist.
    - Listing multiple tasks.
- [x] T013 Implement the "Add Task" command in `src/todo/main.py` CLI loop, prompting for title and optional description, then calling `service.add_task`.
- [x] T014 Implement the "List Tasks" command in `src/todo/main.py` CLI loop, calling `service.list_tasks` and displaying output.

## Phase 4: User Story 2 - Task Lifecycle (Update & Complete) [US2]

**Goal**: As a user, I want to update tasks and mark them as complete so that I can keep my list accurate and track progress.
**Independent Test**: Add task, then use "Complete" command on its ID. Verify status changes.

- [x] T015 Implement `update_task(task_id: int, title: Optional[str] = None, description: Optional[str] = None) -> Task` in `src/todo/service.py`. Raise `ValueError` if `task_id` not found.
- [x] T016 Implement `complete_task(task_id: int) -> Task` in `src/todo/service.py`. Set task status to "completed". Raise `ValueError` if `task_id` not found.
- [x] T017 Implement unit tests for `update_task` in `tests/test_service.py` covering:
    - Updating title/description of an existing task.
    - Updating a non-existent task ID.
    - Title validation during update.
- [x] T018 Implement unit tests for `complete_task` in `tests/test_service.py` covering:
    - Completing an existing task.
    - Completing an already completed task.
    - Completing a non-existent task ID.
- [x] T019 Implement the "Update Task" command in `src/todo/main.py` CLI loop, prompting for ID, new title/description, then calling `service.update_task`.
- [x] T020 Implement the "Complete Task" command in `src/todo/main.py` CLI loop, prompting for ID, then calling `service.complete_task`.

## Phase 5: User Story 3 - Task Removal [US3]

**Goal**: As a user, I want to delete tasks that are no longer relevant so that my list remains uncluttered.
**Independent Test**: Add task, note its ID, delete it, then view the list to confirm it is gone.

- [x] T021 Implement `delete_task(task_id: int) -> bool` in `src/todo/service.py`. Remove the task from storage. Raise `ValueError` if `task_id` not found.
- [x] T022 Implement unit tests for `delete_task` in `tests/test_service.py` covering:
    - Deleting an existing task.
    - Deleting a non-existent task ID.
- [x] T023 Implement the "Delete Task" command in `src/todo/main.py` CLI loop, prompting for ID, then calling `service.delete_task`.

## Phase 6: User Story 4 - Error Handling & Edge Cases [US4]

**Goal**: As a user, I want the system to handle my mistakes gracefully so that the application doesn't crash or lose my session.
**Independent Test**: Enter invalid commands (e.g., "delete abc") and verify the app prints a helpful error message instead of crashing.

- [x] T024 Implement comprehensive input validation in `src/todo/main.py` CLI loop for `task_id` inputs (must be integer, positive).
- [x] T025 Implement error handling in `src/todo/main.py` for `ValueError` exceptions raised by `service.py` methods, displaying user-friendly messages.
- [x] T026 Implement unit/integration tests for `src/todo/main.py` interactions in `tests/test_main.py` (new file) covering:
    - Invalid command inputs.
    - Non-integer IDs.
    - Operations on empty lists (display appropriate message).
- [x] T027 Implement `clear_all()` in `src/todo/service.py` for testing utility (no CLI command).
- [x] T028 Add tests to `tests/test_service.py` for `clear_all()` and edge cases on empty list operations (e.g., trying to update/delete on an empty internal list).

## Phase 7: Polish & Cross-Cutting Concerns

- [x] T029 Update `README.md` with setup, run, and test instructions as defined in `quickstart.md`.
- [x] T030 Ensure 80%+ code coverage for `src/todo/` by running `uv run pytest --cov=src` and add any missing tests.
- [x] T031 Refine all docstrings in `src/todo/*.py` to Google style.
- [x] T032 Run `uv run ruff check --fix src/ tests/` and `uv run black src/ tests/` to ensure linting and formatting compliance.

## Dependencies

- Phase 1: Setup → Phase 2: Foundational Components
- Phase 2: Foundational Components → Phase 3: User Story 1
- Phase 3: User Story 1 → Phase 4: User Story 2
- Phase 4: User Story 2 → Phase 5: User Story 3
- Phase 5: User Story 3 → Phase 6: User Story 4
- Phase 6: User Story 4 → Phase 7: Polish & Cross-Cutting Concerns

## Parallel Execution Opportunities

- **Setup tasks** (T001-T005) can be done in parallel for different files.
- **Service implementation and its tests** within a User Story can be parallelized (e.g., T009/T010 and T011/T012).
- **CLI integration** tasks (e.g., T013, T014) are generally dependent on the service layer.
- **Test files** (`test_models.py`, `test_service.py`, `test_main.py`) can be developed in parallel, but individual tests depend on the code they're testing.

## Implementation Strategy

The implementation will follow an incremental, story-by-story approach. Each User Story will be implemented and tested fully before moving to the next. The MVP for this phase would typically be User Story 1. Error handling will be built incrementally, addressing specific cases as each CRUD operation is implemented, then consolidated in User Story 4.
