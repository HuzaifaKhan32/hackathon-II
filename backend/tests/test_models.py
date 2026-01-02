from models import User, Task
from sqlmodel import Session


def test_create_user(session: Session):
    user = User(email="test@example.com", hashed_password="pw")
    session.add(user)
    session.commit()
    session.refresh(user)
    assert user.id is not None
    assert user.email == "test@example.com"


def test_create_task(session: Session):
    user = User(email="taskuser@example.com", hashed_password="pw")
    session.add(user)
    session.commit()
    session.refresh(user)

    task = Task(title="Test Task", user_id=user.id)
    session.add(task)
    session.commit()
    session.refresh(task)

    assert task.id is not None
    assert task.user_id == user.id
    assert task.title == "Test Task"
