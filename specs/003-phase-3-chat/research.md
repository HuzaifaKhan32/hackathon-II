# Research: Phase III AI Chatbot with MCP

## Decisions

### 1. Chat Server State Management
**Decision**: Stateless chat endpoint with database persistence for conversation history.
**Rationale**:
- Constitution Section 5.1 explicitly requires "NO in-memory state on server" for Phase III+.
- Enables horizontal scaling and resilience (server restarts do not lose user context).
- Conversation history will be fetched from the database on each new message request to provide context to Gemini.

### 2. MCP Tool Design (Granularity)
**Decision**: Design MCP tools to directly map to the core CRUD operations of tasks (`add_task`, `list_tasks`, `update_task`, `complete_task`, `delete_task`).
**Rationale**:
- Simplicity and direct mapping to existing backend service logic from Phase II.
- Reduces complexity for Gemini's function calling to interpret intent.
- Provides fine-grained control for the AI agent over specific task operations.
- Each tool takes `user_id` as an input to maintain user isolation.

### 3. Conversation History Storage
**Decision**: Store conversation history in two new database tables: `conversations` and `messages`.
**Rationale**:
- Provides a structured way to link messages to specific conversations and users.
- `conversations` table tracks each chat session, `messages` stores individual turns.
- Enables efficient retrieval of recent messages for Gemini's context window.
- Complies with "database-backed only" for statelessness (Constitution Section 2.3 - MCP Server).

### 4. Gemini Integration Approach
**Decision**: Utilize Gemini's Function Calling feature for tool invocation, rather than complex prompt engineering for tool selection.
**Rationale**:
- Directly aligns with Constitution Section 2.3 which specifies "Function Calling: Use for MCP tool invocation".
- Offloads the complex mapping of natural language to tool parameters to the LLM, reducing custom logic in the backend.
- Simplifies the backend's role to receiving a function call object, executing the corresponding MCP tool, and feeding the result back to Gemini.

### 5. Chat UI Components
**Decision**: Custom React components for the chat interface.
**Rationale**:
- Constitution Section 2.3 explicitly forbids "OpenAI ChatKit", requiring custom React components.
- Components will include `Message` (for displaying individual messages), `ChatInput` (for user input), `MessageList` (for rendering the conversation flow), and `ChatContainer` (for overall layout and state management).
- Tailwind CSS will be used for styling as per Constitution Section 2.2.
