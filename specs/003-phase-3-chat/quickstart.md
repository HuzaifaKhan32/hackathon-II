# Quickstart: Phase III AI Chatbot with MCP

## Prerequisites
- Phase II application running (Frontend on 3000, Backend on 8000).
- Python 3.13+
- Node.js 20+
- Gemini API Key (set as `GEMINI_API_KEY` in your `.env` file).

## Environment Setup
Ensure your `.env` in the root has:
```ini
DATABASE_URL="postgresql://user:pass@localhost:5432/todo_db"
BETTER_AUTH_SECRET="your-super-secret-key"
GEMINI_API_KEY="your-gemini-api-key"
```

## Backend (FastAPI with MCP Server)
1. **Navigate to backend:** `cd backend`
2. **Install dependencies:** `uv sync`
3. **Run new migrations (for conversations/messages tables):**
   ```bash
   uv run alembic revision --autogenerate -m "Add conversations and messages tables"
   uv run alembic upgrade head
   ```
4. **Start server:** `uv run uvicorn main:app --reload` (Port 8000)

## Frontend (Next.js with Chat UI)
1. **Navigate to frontend:** `cd frontend`
2. **Install dependencies:** `npm install`
3. **Start dev server:** `npm run dev` (Port 3000)

## Usage
1. Open `http://localhost:3000` in your browser.
2. Log in or sign up.
3. Access the chat interface (new UI component) to interact with the AI assistant.
4. Try commands like "Add buy groceries to my list" or "Show my pending tasks".

## Testing
- Backend: `uv run pytest` (will include new tests for chat endpoint and MCP tools)
- Frontend: `npm test` (will include new tests for chat UI components)
