from services.task_service import (
    create_task,
    get_tasks,
    get_task,
    update_task,
    delete_task,
)
from models import Task, User
from sqlmodel import Session


def test_task_crud(session: Session):
    # Setup user
    user = User(email="crud@example.com", hashed_password="pw")
    session.add(user)
    session.commit()
    session.refresh(user)

    # Create
    task = Task(title="My Task", user_id=user.id)
    created = create_task(session, task)
    assert created.id is not None
    assert created.title == "My Task"

    # Read
    tasks = get_tasks(session, user.id)
    assert len(tasks) == 1
    assert tasks[0].id == created.id

    fetched = get_task(session, created.id, user.id)
    assert fetched is not None
    assert fetched.title == "My Task"

    # Update
    updated = update_task(session, created.id, user.id, {"title": "Updated Task"})
    assert updated.title == "Updated Task"

    # Delete
    assert delete_task(session, created.id, user.id) is True
    assert get_task(session, created.id, user.id) is None
