import pytest
from uuid import uuid4
from sqlmodel import select
from mcp_server import tools
from models import Task

def test_add_task(session):
    user_id = uuid4()
    result = tools.add_task(session, user_id, "Test Task", "Description")
    assert result["title"] == "Test Task"
    assert result["description"] == "Description"
    assert result["user_id"] == user_id
    
    statement = select(Task)
    tasks = session.exec(statement).all()
    assert len(tasks) == 1

def test_list_tasks(session):
    user_id = uuid4()
    tools.add_task(session, user_id, "Task 1")
    tools.add_task(session, user_id, "Task 2")
    
    tasks = tools.list_tasks(session, user_id)
    assert len(tasks) == 2
    # Order isn't guaranteed unless specified, but usually insertion order for simple cases
    titles = {t["title"] for t in tasks}
    assert "Task 1" in titles
    assert "Task 2" in titles

def test_update_task(session):
    user_id = uuid4()
    t = tools.add_task(session, user_id, "Old Title")
    t_id = t["id"]
    
    updated = tools.update_task(session, user_id, t_id, title="New Title")
    assert updated["title"] == "New Title"
    
    # Verify DB
    task = session.get(Task, t_id)
    assert task.title == "New Title"

def test_complete_task(session):
    user_id = uuid4()
    t = tools.add_task(session, user_id, "Task")
    t_id = t["id"]
    
    updated = tools.complete_task(session, user_id, t_id, completed=True)
    assert updated["completed"] == True
    
    updated = tools.complete_task(session, user_id, t_id, completed=False)
    assert updated["completed"] == False

def test_delete_task(session):
    user_id = uuid4()
    t = tools.add_task(session, user_id, "Task")
    t_id = t["id"]
    
    res = tools.delete_task(session, user_id, t_id)
    assert "status" in res and res["status"] == "success"
    
    tasks = tools.list_tasks(session, user_id)
    assert len(tasks) == 0
