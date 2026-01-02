# Research: Phase I Console App

## Decisions

### 1. Data Model Implementation
**Decision**: Use `Pydantic` for the Task model.
**Rationale**: 
- Enforces validation rules (Title length 1-200 chars, optional description max 1000 chars) declaratively.
- Aligns with Phase II (FastAPI + SQLModel) which uses Pydantic, making the transition seamless.
- Constitution Section 3.2 mentions "Request Body: Pydantic models". Using it now builds the right habits.
**Alternatives**: 
- `dataclasses`: Good for pure Python, but validation would be manual in `__post_init__` or service layer.
- `dict`: Rejected due to lack of type safety and structure.

### 2. CLI Interaction Pattern
**Decision**: Interactive `while` loop with `input()`.
**Rationale**: 
- Matches "Application menu" requirement.
- Allows persistent state in memory during the session (State is lost on exit, which is expected for Phase I).
- Simpler to implement "User Scenarios" like "Add task -> View list" in a single session than command-line arguments (which would reset memory on every run).

### 3. Project Structure
**Decision**: Standard Python layout with `src` layout.
**Structure**:
```
spec_driven_todo_app/
├── src/
│   └── todo/
│       ├── __init__.py
│       ├── main.py       # Entry point / CLI Loop
│       ├── models.py     # Pydantic models
│       └── service.py    # Business logic (CRUD)
├── tests/
│   ├── __init__.py
│   ├── test_models.py
│   └── test_service.py
├── pyproject.toml        # UV / Project metadata
└── README.md
```
**Rationale**: Complies with Constitution Section 2.1 (`src/` structure, `uv` package manager).

### 4. Testing Strategy
**Decision**: Use `pytest` with `pytest-cov`.
**Rationale**: 
- Mandated by Constitution (80% coverage).
- `service.py` will be the primary target for logic tests.
- `models.py` validation logic will be tested.
- `main.py` (CLI loop) can be tested using `capsys` or `input` mocking, but business logic coverage is the priority.
