from fastapi.testclient import TestClient


def test_register(client: TestClient):
    response = client.post(
        "/api/auth/register", json={"email": "new@example.com", "password": "pw"}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["email"] == "new@example.com"
    assert "id" in data
    assert "hashed_password" not in data


def test_register_duplicate_email(client: TestClient):
    client.post(
        "/api/auth/register", json={"email": "duplicate@example.com", "password": "pw"}
    )
    response = client.post(
        "/api/auth/register", json={"email": "duplicate@example.com", "password": "pw"}
    )
    assert response.status_code == 400
    assert response.json()["detail"] == "Email already registered"


def test_login(client: TestClient):
    # Register first
    client.post(
        "/api/auth/register", json={"email": "login@example.com", "password": "pw"}
    )

    response = client.post(
        "/api/auth/login", data={"username": "login@example.com", "password": "pw"}
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"


def test_login_invalid_credentials(client: TestClient):
    # Try to login without registering first
    response = client.post(
        "/api/auth/login", data={"username": "invalid@example.com", "password": "pw"}
    )
    assert response.status_code == 401
    assert response.json()["detail"] == "Incorrect username or password"

    # Login with wrong password for existing user
    client.post(
        "/api/auth/register",
        json={"email": "wrongpass@example.com", "password": "correct"},
    )
    response = client.post(
        "/api/auth/login",
        data={"username": "wrongpass@example.com", "password": "wrong"},
    )
    assert response.status_code == 401
    assert response.json()["detail"] == "Incorrect username or password"
