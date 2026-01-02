from datetime import datetime
import pytest
from pydantic import ValidationError
from src.todo.models import Task, TaskStatus


def test_create_valid_task():
    task = Task(id=1, title="Buy Milk")
    assert task.id == 1
    assert task.title == "Buy Milk"
    assert task.status == TaskStatus.PENDING
    assert isinstance(task.created_at, datetime)
    assert task.description is None


def test_create_task_with_description():
    task = Task(id=1, title="Buy Milk", description="2% Fat")
    assert task.description == "2% Fat"


def test_title_min_length():
    with pytest.raises(ValidationError):
        Task(id=1, title="")


def test_title_max_length():
    with pytest.raises(ValidationError):
        Task(id=1, title="a" * 201)


def test_title_whitespace():
    with pytest.raises(ValidationError):
        Task(id=1, title="   ")


def test_title_strips_whitespace():
    task = Task(id=1, title="  Buy Milk  ")
    assert task.title == "Buy Milk"


def test_description_max_length():
    with pytest.raises(ValidationError):
        Task(id=1, title="Task", description="a" * 1001)


def test_invalid_status():
    with pytest.raises(ValidationError):
        Task(id=1, title="Task", status="invalid_status")
