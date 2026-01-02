import pytest
from pydantic import ValidationError
from src.todo.service import TodoService
from src.todo.models import TaskStatus


@pytest.fixture
def service():
    return TodoService()


def test_add_task_success(service):
    task = service.add_task("Buy Milk")
    assert task.id == 1
    assert task.title == "Buy Milk"
    assert len(service.list_tasks()) == 1


def test_add_task_with_description(service):
    task = service.add_task("Buy Milk", "2%")
    assert task.description == "2%"


def test_add_task_auto_increment(service):
    t1 = service.add_task("Task 1")
    t2 = service.add_task("Task 2")
    assert t1.id == 1
    assert t2.id == 2


def test_add_task_validation_error(service):
    with pytest.raises(ValidationError):
        service.add_task("")


def test_list_tasks_empty(service):
    assert service.list_tasks() == []


def test_list_tasks_multiple(service):
    service.add_task("T1")
    service.add_task("T2")
    tasks = service.list_tasks()
    assert len(tasks) == 2
    assert tasks[0].title == "T1"
    assert tasks[1].title == "T2"


def test_update_task_success(service):
    task = service.add_task("Old Title")
    updated = service.update_task(task.id, title="New Title", description="New Desc")
    assert updated.title == "New Title"
    assert updated.description == "New Desc"
    assert service.list_tasks()[0].title == "New Title"


def test_update_task_not_found(service):
    with pytest.raises(ValueError, match="not found"):
        service.update_task(999, title="New")


def test_update_task_validation(service):
    task = service.add_task("Valid")
    with pytest.raises(ValueError):
        service.update_task(task.id, title="")


def test_complete_task_success(service):
    task = service.add_task("Task")
    completed = service.complete_task(task.id)
    assert completed.status == TaskStatus.COMPLETED


def test_complete_task_not_found(service):
    with pytest.raises(ValueError, match="not found"):
        service.complete_task(999)


def test_complete_task_already_completed(service):
    task = service.add_task("Task")
    service.complete_task(task.id)
    t2 = service.complete_task(task.id)
    assert t2.status == TaskStatus.COMPLETED


def test_delete_task_success(service):
    task = service.add_task("Task")
    assert service.delete_task(task.id) is True
    assert len(service.list_tasks()) == 0


def test_delete_task_not_found(service):
    with pytest.raises(ValueError, match="not found"):
        service.delete_task(999)


def test_clear_all(service):
    service.add_task("T1")
    service.add_task("T2")
    service.clear_all()
    assert len(service.list_tasks()) == 0
    # check ID reset if intended, though implementation resets it
    t3 = service.add_task("T3")
    assert t3.id == 1
