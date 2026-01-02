# Tasks: Phase III AI Chatbot with MCP

## Phase 1: Setup

- [x] T001 Update `backend/pyproject.toml` to add `google-generativeai`, `python-dotenv` and MCP SDK (if available/needed).
- [ ] T002 Update `frontend/package.json` to add any new chat-related dependencies (e.g., UI libraries if not using plain Tailwind).
- [x] T003 Add `GEMINI_API_KEY` to the root `.env` template.
- [x] T004 Create `backend/mcp_server/` directory for MCP tool definitions.
- [x] T005 Create `backend/services/chat_service.py` to house the core chatbot logic.
- [x] T006 Create `frontend/app/chat/` directory for the chat page.
- [x] T007 Create `frontend/components/chat/` directory for chat UI components.

## Phase 2: Foundational Components (Database & MCP)

- [x] T008 [P] Define `Conversation` SQLModel in `backend/models.py` (`id`, `user_id`, `created_at`, `updated_at`).
- [x] T009 [P] Define `Message` SQLModel in `backend/models.py` (`id`, `user_id`, `conversation_id`, `role`, `content`, `created_at`).
- [x] T010 Generate and apply Alembic migration for `Conversation` and `Message` tables in `backend/migrations/`.
- [x] T011 Implement the 5 MCP tools (`add_task`, `list_tasks`, `update_task`, `complete_task`, `delete_task`) in `backend/mcp_server/tools.py`. These tools will call the `backend/services/task_service.py` methods.
- [x] T012 Implement `backend/tests/test_mcp_tools.py` for unit tests of the MCP tools.
- [x] T013 Create an initial `backend/routes/chat.py` with an empty `POST /api/{user_id}/chat` endpoint.

## Phase 3: User Story 1 - Natural Language Task Creation [US1]

**Goal**: As a user, I want to add tasks by describing them naturally so that I can quickly capture ideas without filling out forms.
**Independent Test**: Send the message "Add a task to call John" via the chat API. Verify a new task with title "Call John" is created in the database and the response confirms it.

- [x] T014 Implement Gemini API integration in `backend/services/chat_service.py`, including function calling setup with the MCP tool definitions.
- [x] T015 Implement logic in `backend/services/chat_service.py` to process user messages, send to Gemini, execute tool calls, and generate initial AI responses.
- [x] T016 Implement `POST /api/{user_id}/chat` in `backend/routes/chat.py` to accept user messages and return AI responses, using `chat_service`.
- [x] T017 Create `frontend/components/chat/ChatInput.tsx` for user message input.
- [x] T018 Create `frontend/components/chat/Message.tsx` for displaying individual chat messages.
- [x] T019 Create `frontend/components/chat/MessageList.tsx` for rendering a list of messages.
- [x] T020 Create `frontend/components/chat/ChatContainer.tsx` to orchestrate chat UI components.
- [x] T021 Create `frontend/app/chat/page.tsx` and integrate `ChatContainer`.
- [x] T022 Update `frontend/lib/api.ts` to include the new chat API endpoint.
- [x] T023 Implement `backend/tests/test_chat_endpoint.py` for `POST /api/{user_id}/chat`, testing basic message processing and `add_task` invocation.
- [ ] T024 Create `frontend/tests/chat_ui.test.ts` for unit tests of chat UI components.

## Phase 4: User Story 2 - Context-Aware Task Management [US2]

**Goal**: As a user, I want the AI to understand the context of my list so that I can manage tasks as if I were talking to a human assistant.
**Independent Test**: Add a task "Test Task". Send "Show my tasks". Then send "Delete it". Verify "Test Task" is deleted.

- [x] T025 Implement logic in `backend/services/chat_service.py` to fetch the last N messages from the DB (e.g., 10) for the given `conversation_id`.
- [x] T026 Modify Gemini API call in `backend/services/chat_service.py` to include conversation history in the prompt context.
- [x] T027 Implement logic in `backend/services/chat_service.py` to store both user and AI messages in the `messages` table after each turn.
- [x] T028 Add tests to `backend/tests/test_chat_endpoint.py` for context-aware commands (e.g., "Delete it" after "Show my tasks").
- [x] T029 Implement basic state management in `frontend/app/chat/page.tsx` to load conversation history on chat open.

## Phase 5: User Story 3 - Information Retrieval [US3]

**Goal**: As a user, I want to ask questions about my tasks so that I can get a summary without scrolling through lists.
**Independent Test**: Create 3 pending tasks and 2 completed ones. Ask "What is pending?". Verify only the 3 pending tasks are listed in the response.

- [x] T030 Refine `backend/mcp_server/tools.py` `list_tasks` output to be more human-readable for AI summaries.
- [x] T031 Enhance `backend/services/chat_service.py` to process Gemini responses that summarize `list_tasks` results.
- [x] T032 Add tests to `backend/tests/test_chat_endpoint.py` for various information retrieval queries ("What's pending?", "Show all my tasks").

## Phase 6: Edge Cases & Error Handling

- [x] T033 Implement robust error handling in `backend/services/chat_service.py` for Gemini API rate limits (return 429), timeouts (return 503), and other API errors.
- [x] T034 Implement logic in `backend/routes/chat.py` to catch `ValueError` from MCP tools (e.g., "Task ID not found") and translate them into user-friendly AI responses.
- [x] T035 Implement frontend logic to display network/API errors from the chat endpoint gracefully.
- [x] T036 Add tests to `backend/tests/test_chat_endpoint.py` for defined edge cases (rate limits, non-existent task IDs, empty intent).

## Phase 7: Polish & Cross-Cutting Concerns

- [x] T037 Update `README.md` with chat feature usage examples and setup instructions for Gemini API key.
- [ ] T038 Ensure 80%+ code coverage for `backend/` chatbot business logic and 70%+ for `frontend/` chat UI components.
- [ ] T039 Run `ruff check --fix backend/` and `black backend/` for backend code.
- [ ] T040 Run `eslint --fix frontend/` and `prettier --write frontend/` for frontend code.

## Dependencies

- Phase 1: Setup → Phase 2: Foundational Components
- Phase 2: Foundational Components → Phase 3: User Story 1
- Phase 3: User Story 1 → Phase 4: User Story 2
- Phase 4: User Story 2 → Phase 5: User Story 3
- Phase 5: User Story 3 → Phase 6: Edge Cases & Error Handling
- Phase 6: Edge Cases & Error Handling → Phase 7: Polish & Cross-Cutting Concerns

## Parallel Execution Opportunities

- **MCP tool implementation** (T011, T012) can be parallelized with **Gemini integration setup** (T014).
- **Frontend chat UI component development** (T017-T021) can be done largely in parallel with **backend chat endpoint implementation** (T015, T016).
- **Tests** (e.g., T012, T023, T024, T028, T032, T036) are highly parallelizable with their respective implementation tasks.

## Implementation Strategy

The implementation will follow a user story-driven approach. First, the core task creation through natural language will be established. Then, conversation context and the full range of CRUD operations via natural language will be addressed. Error handling and edge cases will be integrated incrementally and then thoroughly tested in a dedicated phase. The final phase ensures quality and documentation standards are met.
