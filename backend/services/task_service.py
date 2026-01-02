from sqlmodel import Session, select
from models import Task
from typing import List, Optional
from uuid import UUID


def create_task(session: Session, task: Task) -> Task:
    session.add(task)
    session.commit()
    session.refresh(task)
    return task


def get_tasks(
    session: Session, user_id: UUID, offset: int = 0, limit: int = 100
) -> List[Task]:
    statement = select(Task).where(Task.user_id == user_id).offset(offset).limit(limit)
    return session.exec(statement).all()


def get_task(session: Session, task_id: int, user_id: UUID) -> Optional[Task]:
    statement = select(Task).where(Task.id == task_id).where(Task.user_id == user_id)
    return session.exec(statement).first()


def update_task(
    session: Session, task_id: int, user_id: UUID, task_data: dict
) -> Optional[Task]:
    task = get_task(session, task_id, user_id)
    if not task:
        return None
    for key, value in task_data.items():
        setattr(task, key, value)
    session.add(task)
    session.commit()
    session.refresh(task)
    return task


def delete_task(session: Session, task_id: int, user_id: UUID) -> bool:
    task = get_task(session, task_id, user_id)
    if not task:
        return False
    session.delete(task)
    session.commit()
    return True
