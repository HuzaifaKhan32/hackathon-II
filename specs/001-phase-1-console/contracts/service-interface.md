# Service Interface: TaskService

This defines the internal API provided by `src/todo/service.py`.

## Methods

### `add_task`
Creates a new task.
- **Input**: 
  - `title` (str): Task title
  - `description` (str, optional): Task description
- **Output**: `Task` object
- **Raises**: `ValueError` if validation fails

### `get_task`
Retrieves a task by ID.
- **Input**: 
  - `task_id` (int)
- **Output**: `Task` object or `None` if not found

### `list_tasks`
Retrieves all tasks.
- **Input**: None
- **Output**: `List[Task]` (Empty list if none)

### `update_task`
Modifies an existing task.
- **Input**:
  - `task_id` (int)
  - `title` (str, optional)
  - `description` (str, optional)
- **Output**: `Task` (The updated task)
- **Raises**: `ValueError` if ID not found or validation fails

### `complete_task`
Marks a task as completed.
- **Input**: `task_id` (int)
- **Output**: `Task` (The updated task)
- **Raises**: `ValueError` if ID not found

### `delete_task`
Removes a task.
- **Input**: `task_id` (int)
- **Output**: `bool` (True if deleted, False/Error if not found)
- **Raises**: `ValueError` if ID not found (Optional design choice, boolean return is also valid for idempotency, but strict CRUD usually raises). *Decision: Raise ValueError for consistency.*

### `clear_all`
Removes all tasks (Helper for testing/reset).
- **Input**: None
- **Output**: None
