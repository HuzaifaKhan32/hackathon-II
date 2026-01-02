# API Contract: REST Endpoints

**Base URL**: `/api`

## Authentication
(Managed by Better Auth / Auth Routes)
- `POST /api/auth/register`
- `POST /api/auth/login`

## Tasks Resources

**Common Header**: `Authorization: Bearer <token>`

### List Tasks
- **GET** `/api/tasks`
- **Response**: `200 OK`
  ```json
  [
    {
      "id": 1,
      "user_id": "uuid...",
      "title": "Buy Milk",
      "description": "2% Fat",
      "completed": false,
      "created_at": "2025-..."
    }
  ]
  ```

### Create Task
- **POST** `/api/tasks`
- **Body**:
  ```json
  {
    "title": "Buy Milk",
    "description": "Optional"
  }
  ```
- **Response**: `201 Created` (returns created Task object)

### Get Task
- **GET** `/api/tasks/{task_id}`
- **Response**: `200 OK` (Task object) OR `404 Not Found`

### Update Task
- **PUT/PATCH** `/api/tasks/{task_id}`
- **Body** (Partial):
  ```json
  {
    "completed": true
  }
  ```
- **Response**: `200 OK` (Updated Task object)

### Delete Task
- **DELETE** `/api/tasks/{task_id}`
- **Response**: `204 No Content`
