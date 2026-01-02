from fastapi.testclient import TestClient
from models import User, Task
from auth import create_access_token
from sqlmodel import Session


def test_create_task(client: TestClient, session: Session):
    # Setup user
    user = User(email="task_owner@example.com", hashed_password="pw")
    session.add(user)
    session.commit()
    session.refresh(user)

    token = create_access_token({"sub": str(user.id)})
    headers = {"Authorization": f"Bearer {token}"}

    response = client.post(
        "/api/tasks/",
        json={"title": "New Task", "description": "Desc"},
        headers=headers,
    )
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == "New Task"
    assert data["user_id"] == str(user.id)


def test_read_tasks_isolation(client: TestClient, session: Session):
    # User A
    user_a = User(email="a@example.com", hashed_password="pw")
    session.add(user_a)
    session.commit()
    session.refresh(user_a)
    task_a = Task(title="Task A", user_id=user_a.id)
    session.add(task_a)

    # User B
    user_b = User(email="b@example.com", hashed_password="pw")
    session.add(user_b)
    session.commit()
    session.refresh(user_b)
    task_b = Task(title="Task B", user_id=user_b.id)
    session.add(task_b)

    session.commit()

    # Login as A
    token_a = create_access_token({"sub": str(user_a.id)})
    headers_a = {"Authorization": f"Bearer {token_a}"}

    response = client.get("/api/tasks/", headers=headers_a)
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1
    assert data[0]["title"] == "Task A"


def test_update_task(client: TestClient, session: Session):
    user = User(email="update@example.com", hashed_password="pw")
    session.add(user)
    session.commit()
    session.refresh(user)
    task = Task(title="Original", user_id=user.id)
    session.add(task)
    session.commit()
    session.refresh(task)

    token = create_access_token({"sub": str(user.id)})
    headers = {"Authorization": f"Bearer {token}"}

    response = client.patch(
        f"/api/tasks/{task.id}", json={"title": "Changed"}, headers=headers
    )
    assert response.status_code == 200
    assert response.json()["title"] == "Changed"


def test_toggle_task_completion(client: TestClient, session: Session):
    user = User(email="toggle@example.com", hashed_password="pw")
    session.add(user)
    session.commit()
    session.refresh(user)
    task = Task(title="Toggle Me", user_id=user.id, completed=False)
    session.add(task)
    session.commit()
    session.refresh(task)

    token = create_access_token({"sub": str(user.id)})
    headers = {"Authorization": f"Bearer {token}"}

    # Toggle to true
    response = client.patch(
        f"/api/tasks/{task.id}", json={"completed": True}, headers=headers
    )
    assert response.status_code == 200
    assert response.json()["completed"] is True

    # Toggle to false
    response = client.patch(
        f"/api/tasks/{task.id}", json={"completed": False}, headers=headers
    )
    assert response.status_code == 200
    assert response.json()["completed"] is False


def test_delete_task(client: TestClient, session: Session):
    user = User(email="delete@example.com", hashed_password="pw")
    session.add(user)
    session.commit()
    session.refresh(user)
    task = Task(title="To Delete", user_id=user.id)
    session.add(task)
    session.commit()
    session.refresh(task)

    token = create_access_token({"sub": str(user.id)})
    headers = {"Authorization": f"Bearer {token}"}

    response = client.delete(f"/api/tasks/{task.id}", headers=headers)
    assert response.status_code == 204

    # Verify gone
    response = client.get(f"/api/tasks/{task.id}", headers=headers)
    assert response.status_code == 404


def test_get_nonexistent_task(client: TestClient, session: Session):
    user = User(email="nonexistent@example.com", hashed_password="pw")
    session.add(user)
    session.commit()
    session.refresh(user)
    token = create_access_token({"sub": str(user.id)})
    headers = {"Authorization": f"Bearer {token}"}
    response = client.get("/api/tasks/999", headers=headers)
    assert response.status_code == 404


def test_update_nonexistent_task(client: TestClient, session: Session):
    user = User(email="update_nonexistent@example.com", hashed_password="pw")
    session.add(user)
    session.commit()
    session.refresh(user)
    token = create_access_token({"sub": str(user.id)})
    headers = {"Authorization": f"Bearer {token}"}
    response = client.patch(
        "/api/tasks/999", json={"title": "Should Not Update"}, headers=headers
    )
    assert response.status_code == 404


def test_delete_nonexistent_task(client: TestClient, session: Session):
    user = User(email="delete_nonexistent@example.com", hashed_password="pw")
    session.add(user)
    session.commit()
    session.refresh(user)
    token = create_access_token({"sub": str(user.id)})
    headers = {"Authorization": f"Bearer {token}"}
    response = client.delete("/api/tasks/999", headers=headers)
    assert response.status_code == 404


def test_unauthorized_access_to_task(client: TestClient, session: Session):
    user_owner = User(email="owner@example.com", hashed_password="pw")
    session.add(user_owner)
    session.commit()
    session.refresh(user_owner)
    task = Task(title="Owner's Task", user_id=user_owner.id)
    session.add(task)
    session.commit()
    session.refresh(task)

    user_intruder = User(email="intruder@example.com", hashed_password="pw")
    session.add(user_intruder)
    session.commit()
    session.refresh(user_intruder)
    token_intruder = create_access_token({"sub": str(user_intruder.id)})
    headers_intruder = {"Authorization": f"Bearer {token_intruder}"}

    response = client.get(f"/api/tasks/{task.id}", headers=headers_intruder)
    assert response.status_code == 404  # Should be 404 to hide existence


def test_unauthorized_task_update(client: TestClient, session: Session):
    user_owner = User(email="owner_update@example.com", hashed_password="pw")
    session.add(user_owner)
    session.commit()
    session.refresh(user_owner)
    task = Task(title="Owner's Task", user_id=user_owner.id)
    session.add(task)
    session.commit()
    session.refresh(task)

    user_intruder = User(email="intruder_update@example.com", hashed_password="pw")
    session.add(user_intruder)
    session.commit()
    session.refresh(user_intruder)
    token_intruder = create_access_token({"sub": str(user_intruder.id)})
    headers_intruder = {"Authorization": f"Bearer {token_intruder}"}

    response = client.patch(
        f"/api/tasks/{task.id}",
        json={"title": "Intruder Change"},
        headers=headers_intruder,
    )
    assert response.status_code == 404


def test_unauthorized_task_delete(client: TestClient, session: Session):
    user_owner = User(email="owner_delete@example.com", hashed_password="pw")
    session.add(user_owner)
    session.commit()
    session.refresh(user_owner)
    task = Task(title="Owner's Task", user_id=user_owner.id)
    session.add(task)
    session.commit()
    session.refresh(task)

    user_intruder = User(email="intruder_delete@example.com", hashed_password="pw")
    session.add(user_intruder)
    session.commit()
    session.refresh(user_intruder)
    token_intruder = create_access_token({"sub": str(user_intruder.id)})
    headers_intruder = {"Authorization": f"Bearer {token_intruder}"}

    response = client.delete(f"/api/tasks/{task.id}", headers=headers_intruder)
    assert response.status_code == 404
