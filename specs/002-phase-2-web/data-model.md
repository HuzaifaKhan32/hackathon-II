# Data Model: Phase II

## Entities

### User
Represents a registered system user.

| Field | Type | Required | Constraints | Description |
|-------|------|----------|-------------|-------------|
| `id` | `UUID` | Yes | Primary Key | Unique user identifier |
| `email` | `String` | Yes | Unique, Email format | User's login email |
| `password_hash` | `String` | Yes | - | Hashed password (never plain) |
| `created_at` | `DateTime` | Yes | Default: Now | Account creation time |

### Task
Represents a todo item belonging to a user.

| Field | Type | Required | Constraints | Description |
|-------|------|----------|-------------|-------------|
| `id` | `Integer` | Yes | Primary Key, Serial | Unique task identifier |
| `user_id` | `UUID` | Yes | FK -> User.id | Owner of the task |
| `title` | `String` | Yes | 1-200 chars | Task summary |
| `description` | `String` | No | Max 1000 chars | Detailed info |
| `completed` | `Boolean` | Yes | Default: False | Status |
| `created_at` | `DateTime` | Yes | Default: Now | Creation time |

## Relationships
- **User -> Tasks**: One-to-Many. A user can have multiple tasks.
- **Task -> User**: Many-to-One. A task belongs to exactly one user.
- **Constraint**: `ON DELETE CASCADE` on `tasks.user_id`.

## Validation Rules
1. **User Email**: Must be valid email format.
2. **Task Title**: 1-200 characters, no whitespace-only.
3. **Task User**: Must be a valid UUID corresponding to an existing user.
