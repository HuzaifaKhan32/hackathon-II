# Quickstart: Phase II Web App

## Prerequisites
- Node.js 20+
- Python 3.13+
- Docker (for local Postgres) or a running Postgres instance

## Environment Setup
Create a `.env` file in the root:
```ini
DATABASE_URL="postgresql://user:pass@localhost:5432/todo_db"
BETTER_AUTH_SECRET="your-super-secret-key"
```

## Backend (FastAPI)
1. Navigate to backend: `cd backend`
2. Install dependencies: `uv sync`
3. Run migrations: `uv run alembic upgrade head`
4. Start server: `uv run uvicorn main:app --reload` (Port 8000)

## Frontend (Next.js)
1. Navigate to frontend: `cd frontend`
2. Install dependencies: `npm install`
3. Start dev server: `npm run dev` (Port 3000)

## Usage
Open `http://localhost:3000` to access the application.
Sign up for an account to start managing tasks.
