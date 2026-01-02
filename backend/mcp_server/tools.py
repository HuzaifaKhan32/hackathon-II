from typing import List, Optional, Dict, Any
from uuid import UUID
from sqlmodel import Session
from models import Task
from services import task_service

# Wrapper functions that inject session and user_id

def add_task(session: Session, user_id: UUID, title: str, description: Optional[str] = None) -> Dict[str, Any]:
    """Creates a new task."""
    task = Task(title=title, description=description, user_id=user_id)
    created_task = task_service.create_task(session, task)
    return created_task.model_dump()

def list_tasks(session: Session, user_id: UUID) -> List[Dict[str, Any]]:
    """Lists all tasks for the user."""
    tasks = task_service.get_tasks(session, user_id)
    return [t.model_dump() for t in tasks]

def update_task(session: Session, user_id: UUID, task_id: int, title: Optional[str] = None, description: Optional[str] = None) -> Dict[str, Any]:
    """Updates a task's title or description."""
    data = {}
    if title is not None:
        data['title'] = title
    if description is not None:
        data['description'] = description
    
    updated = task_service.update_task(session, task_id, user_id, data)
    if updated:
        return updated.model_dump()
    return {"error": f"Task {task_id} not found"}

def complete_task(session: Session, user_id: UUID, task_id: int, completed: bool = True) -> Dict[str, Any]:
    """Marks a task as completed (or incomplete)."""
    updated = task_service.update_task(session, task_id, user_id, {"completed": completed})
    if updated:
        return updated.model_dump()
    return {"error": f"Task {task_id} not found"}

def delete_task(session: Session, user_id: UUID, task_id: int) -> Dict[str, Any]:
    """Deletes a task."""
    success = task_service.delete_task(session, task_id, user_id)
    if success:
        return {"status": "success", "message": f"Task {task_id} deleted"}
    return {"error": f"Task {task_id} not found"}

# Tool definitions for Gemini (excluding session and user_id)
# These schemas describe how the LLM should call the tools.
TOOLS_SCHEMA = [
    {
        "function_declarations": [
            {
                "name": "add_task",
                "description": "Add a new task to the user's list.",
                "parameters": {
                    "type": "OBJECT",
                    "properties": {
                        "title": {"type": "STRING", "description": "The title of the task."},
                        "description": {"type": "STRING", "description": "Optional description of the task."}
                    },
                    "required": ["title"]
                }
            },
            {
                "name": "list_tasks",
                "description": "List all tasks in the user's todo list.",
                "parameters": {
                    "type": "OBJECT",
                    "properties": {},
                }
            },
            {
                "name": "update_task",
                "description": "Update an existing task's title or description.",
                "parameters": {
                    "type": "OBJECT",
                    "properties": {
                        "task_id": {"type": "INTEGER", "description": "The ID of the task to update."},
                        "title": {"type": "STRING", "description": "The new title."},
                        "description": {"type": "STRING", "description": "The new description."}
                    },
                    "required": ["task_id"]
                }
            },
            {
                "name": "complete_task",
                "description": "Mark a task as completed or incomplete.",
                "parameters": {
                    "type": "OBJECT",
                    "properties": {
                        "task_id": {"type": "INTEGER", "description": "The ID of the task."},
                        "completed": {"type": "BOOLEAN", "description": "True to mark as complete, False for incomplete. Defaults to True."}
                    },
                    "required": ["task_id"]
                }
            },
            {
                "name": "delete_task",
                "description": "Delete a task permanently.",
                "parameters": {
                    "type": "OBJECT",
                    "properties": {
                        "task_id": {"type": "INTEGER", "description": "The ID of the task to delete."}
                    },
                    "required": ["task_id"]
                }
            }
        ]
    }
]
