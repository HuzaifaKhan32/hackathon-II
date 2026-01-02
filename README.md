# Todo Full-Stack Web App

A full-stack web application for managing tasks, built as a monorepo with a FastAPI backend and a Next.js frontend. It features user authentication, personal task management, and an AI-powered chat interface.

## Features

-   **User Authentication**: Secure signup and login using JWT.
-   **Personal Task Dashboard**: View, create, update, and delete tasks.
-   **Task Status Management**: Mark tasks as complete/incomplete.
-   **AI Chat Integration**: Interact with an AI assistant for task management.
-   **Responsive UI**: Modern, intuitive user interface built with Next.js and Tailwind CSS.
-   **PostgreSQL Database**: Persistent storage for users and tasks.

## Technologies Used

### Backend (FastAPI)
-   **Framework**: FastAPI
-   **ORM**: SQLModel
-   **Database**: PostgreSQL
-   **Authentication**: JWT with `python-jose` and `passlib`
-   **Package Manager**: `uv`
-   **Testing**: `pytest`

### Frontend (Next.js)
-   **Framework**: Next.js (React)
-   **Styling**: Tailwind CSS
-   **Language**: TypeScript
-   **Testing**: Jest, React Testing Library

### Infrastructure
-   **Containerization**: Docker (for local PostgreSQL)

## Prerequisites

-   Python 3.12+
-   Node.js 18+
-   Docker and Docker Compose (for database)

## Setup

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd spec_driven_todo_app # or your project directory
    ```

2.  **Environment Variables**:
    Create a `.env` file in the root of the project with the following content. Replace placeholders with your actual values.
    ```ini
    DATABASE_URL="postgresql://user:password@localhost:5432/todo_db" # Use your Neon DB string here
    BETTER_AUTH_SECRET="your-super-secret-key-for-jwt-signing" # Generate a strong random key
    GEMINI_API_KEY="your-gemini-api-key" # Get from Google AI Studio
    ```
    (Note: If you're using Neon, replace `localhost:5432` with your Neon connection string. The Docker setup uses the provided local one.)

3.  **Start the Database (PostgreSQL with Docker)**:
    ```bash
    docker-compose up -d db
    ```
    This will start a PostgreSQL container in the background.

4.  **Backend Setup**:
    Navigate to the `backend` directory, create a virtual environment, and install dependencies:
    ```bash
    cd backend
    ./.tools/bin/uv venv .venv # or python3 -m venv .venv
    ./.tools/bin/uv pip install -p .venv fastapi uvicorn sqlmodel psycopg2-binary alembic passlib python-jose[cryptography] python-multipart pytest pytest-cov httpx
    ```
    Run database migrations to create tables:
    ```bash
    DATABASE_URL="postgresql://user:password@localhost:5432/todo_db" .venv/bin/alembic upgrade head
    ```
    (Ensure `DATABASE_URL` matches your `.env` for migrations or directly use your Neon connection string.)

5.  **Frontend Setup**:
    Navigate to the `frontend` directory and install Node.js dependencies:
    ```bash
    cd ../frontend
    npm install
    ```

## Running the Application

1.  **Start Backend API**:
    In a new terminal, navigate to the `backend` directory and run:
    ```bash
    cd backend
    DATABASE_URL="postgresql://user:password@localhost:5432/todo_db" .venv/bin/uv run uvicorn main:app --reload
    ```
    (Ensure `DATABASE_URL` matches your `.env`.)
    The API will be available at `http://localhost:8000`.

2.  **Start Frontend Development Server**:
    In another terminal, navigate to the `frontend` directory and run:
    ```bash
    cd frontend
    npm run dev
    ```
    The frontend application will be available at `http://localhost:3000`.

## Testing

### Backend Tests
Navigate to the `backend` directory and run:
```bash
cd backend
DATABASE_URL="sqlite:///:memory:" .venv/bin/pytest # Uses in-memory SQLite for faster tests
```

### Frontend Tests
Navigate to the `frontend` directory and run:
```bash
cd frontend
npm test
```

## Development Workflow

1.  Make changes to backend code.
2.  Run backend tests (`cd backend && DATABASE_URL="sqlite:///:memory:" .venv/bin/pytest`).
3.  Make changes to frontend code.
4.  Run frontend tests (`cd frontend && npm test`).
5.  Ensure Dockerized PostgreSQL is running (`docker-compose up -d db`).
6.  Run backend server (`cd backend && DATABASE_URL="..." .venv/bin/uv run uvicorn main:app --reload`).
7.  Run frontend dev server (`cd frontend && npm run dev`).

## License

MIT