# API Contracts: Phase III

## 1. Chat API Endpoint

- **POST** `/api/{user_id}/chat`
- **Description**: Receives a user message, processes it with Gemini, executes any necessary MCP tools, and returns the AI's response.
- **Request Body**:
  ```json
  {
    "conversation_id": "string", // UUID or int, optional: new conversation if not provided
    "message": "string" // The user's message
  }
  ```
- **Response**: `200 OK`
  ```json
  {
    "conversation_id": "string",
    "assistant_message": "string", // AI's natural language response
    "tool_calls": [ // Optional: if tools were invoked
      {
        "tool_name": "string",
        "tool_args": {}
      }
    ],
    "new_tasks": [], // Optional: if add_task was called
    "updated_tasks": [] // Optional: if update_task or complete_task was called
  }
  ```
- **Error Responses**:
    - `400 Bad Request`: Invalid message format, validation error.
    - `401 Unauthorized`: Missing or invalid JWT.
    - `403 Forbidden`: User tries to access another user's resources.
    - `429 Too Many Requests`: Gemini API rate limit exceeded.
    - `500 Internal Server Error`: Backend/Gemini/DB error.

## 2. MCP Server Tools (Internal API)

These are the functions exposed by the MCP Server for Gemini's function calling. They operate on behalf of the `user_id` extracted from the authenticated JWT.

### `add_task`
- **Input**:
  ```json
  {
    "user_id": "string", // UUID of the authenticated user
    "title": "string",
    "description": "string" // optional
  }
  ```
- **Output**:
  ```json
  {
    "task_id": "integer",
    "status": "string", // "created"
    "title": "string"
  }
  ```

### `list_tasks`
- **Input**:
  ```json
  {
    "user_id": "string", // UUID of the authenticated user
    "status": "string" // optional: "all", "pending", "completed"
  }
  ```
- **Output**:
  ```json
  [
    {
      "id": "integer",
      "title": "string",
      "completed": "boolean",
      "created_at": "string"
    }
  ]
  ```

### `complete_task`
- **Input**:
  ```json
  {
    "user_id": "string", // UUID of the authenticated user
    "task_id": "integer"
  }
  ```
- **Output**:
  ```json
  {
    "task_id": "integer",
    "status": "string", // "completed"
    "title": "string"
  }
  ```

### `delete_task`
- **Input**:
  ```json
  {
    "user_id": "string", // UUID of the authenticated user
    "task_id": "integer"
  }
  ```
- **Output**:
  ```json
  {
    "task_id": "integer",
    "status": "string", // "deleted"
    "title": "string"
  }
  ```

### `update_task`
- **Input**:
  ```json
  {
    "user_id": "string", // UUID of the authenticated user
    "task_id": "integer",
    "title": "string", // optional
    "description": "string" // optional
  }
  ```
- **Output**:
  ```json
  {
    "task_id": "integer",
    "status": "string", // "updated"
    "title": "string"
  }
  ```
