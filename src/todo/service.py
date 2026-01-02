from typing import List, Optional
from src.todo.models import Task


class TodoService:
    """
    Service layer for managing Todo tasks.
    Maintains an in-memory list of tasks.
    """

    def __init__(self):
        self._tasks: List[Task] = []
        self._id_counter = 1

    def add_task(self, title: str, description: Optional[str] = None) -> Task:
        """
        Creates and adds a new task.

        Args:
            title: The title of the task.
            description: Optional description.

        Returns:
            The created Task object.
        """
        # Title validation is handled by the Pydantic model
        task = Task(id=self._id_counter, title=title, description=description)
        self._tasks.append(task)
        self._id_counter += 1
        return task

    def list_tasks(self) -> List[Task]:
        """Returns the list of all tasks."""
        return self._tasks

    def update_task(
        self,
        task_id: int,
        title: Optional[str] = None,
        description: Optional[str] = None,
    ) -> Task:
        """
        Updates an existing task.

        Args:
            task_id: ID of the task to update.
            title: New title (optional).
            description: New description (optional).

        Returns:
            The updated Task object.

        Raises:
            ValueError: If task_id is not found or validation fails.
        """
        task = next((t for t in self._tasks if t.id == task_id), None)
        if not task:
            raise ValueError(f"Task with ID {task_id} not found")

        if title is not None:
            if not title.strip():
                raise ValueError("Title cannot be empty or whitespace only")
            if len(title) > 200:
                raise ValueError("Title too long")
            task.title = title.strip()

        if description is not None:
            if len(description) > 1000:
                raise ValueError("Description too long")
            task.description = description

        return task

    def complete_task(self, task_id: int) -> Task:
        """
        Marks a task as completed.

        Args:
            task_id: ID of the task.

        Returns:
            The updated Task object.

        Raises:
            ValueError: If task_id is not found.
        """
        task = next((t for t in self._tasks if t.id == task_id), None)
        if not task:
            raise ValueError(f"Task with ID {task_id} not found")

        from src.todo.models import TaskStatus

        task.status = TaskStatus.COMPLETED
        return task

    def delete_task(self, task_id: int) -> bool:
        """
        Deletes a task.

        Args:
            task_id: ID of the task.

        Returns:
            True if deleted.

        Raises:
            ValueError: If task_id is not found.
        """
        task = next((t for t in self._tasks if t.id == task_id), None)
        if not task:
            raise ValueError(f"Task with ID {task_id} not found")
        self._tasks.remove(task)
        return True

    def clear_all(self):
        """Utility for testing"""
        self._tasks = []
        self._id_counter = 1
