# Data Model: Phase I

## Entities

### Task
Represents a single item in the todo list.

| Field | Type | Required | constraints | Description |
|-------|------|----------|-------------|-------------|
| `id` | `int` | Yes | Unique, Auto-incrementing | Unique identifier |
| `title` | `str` | Yes | 1-200 chars, No whitespace-only | The task name |
| `description` | `str` | No | Max 1000 chars | Optional details |
| `status` | `str` | Yes | "pending" or "completed" | Current state (Default: "pending") |
| `created_at` | `datetime` | Yes | - | Timestamp of creation |

## Validation Rules
1. **Title**: Must be provided. Stripped of whitespace. Length between 1 and 200 characters.
2. **Description**: If provided, max 1000 characters.
3. **Status**: Must be valid enum value.
