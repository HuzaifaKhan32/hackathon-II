import pytest
from typing import Generator
import os
import sys

# Ensure backend module is found
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# Import SQLModel components early, but define models later
from sqlmodel import Session, create_engine, SQLModel  # Import SQLModel here

# Import models to register them with SQLModel.metadata

from main import app
from database import get_session
from fastapi.testclient import TestClient


@pytest.fixture(name="session")
def session_fixture() -> Generator[Session, None, None]:
    engine = create_engine(
        "sqlite:///:memory:", connect_args={"check_same_thread": False}
    )

    # print("\n--- Before create_all ---")
    # print("Tables in metadata:", SQLModel.metadata.tables.keys())
    SQLModel.metadata.create_all(engine)  # Create tables for each test
    # print("--- After create_all ---")
    # print("Tables in metadata (after create_all):", SQLModel.metadata.tables.keys())

    with Session(engine) as session:
        yield session

    # print("--- Before drop_all ---")
    SQLModel.metadata.drop_all(engine)  # Clean up after tests
    # print("--- After drop_all ---")


@pytest.fixture(name="client")
def client_fixture(session: Session):  # Depends on session
    # For testing, we replace the get_session dependency in our app
    def get_session_override():
        yield session

    # Temporarily override the get_session dependency
    app.dependency_overrides[get_session] = get_session_override

    client = TestClient(app)
    yield client

    # Clean up overrides after the test
    app.dependency_overrides.clear()
