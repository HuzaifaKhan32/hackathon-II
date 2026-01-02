# Data Model: Phase III

## Entities

### Conversation
Represents a user's chat session with the AI assistant.

| Field | Type | Required | Constraints | Description |
|-------|------|----------|-------------|-------------|
| `id` | `Integer` | Yes | Primary Key, Serial | Unique conversation identifier |
| `user_id` | `UUID` | Yes | FK -> User.id, ON DELETE CASCADE | Owner of the conversation |
| `created_at` | `DateTime` | Yes | Default: Now | Conversation start time |
| `updated_at` | `DateTime` | Yes | Auto-update | Last activity time |

### Message
Represents a single message within a conversation, from either user or assistant.

| Field | Type | Required | Constraints | Description |
|-------|------|----------|-------------|-------------|
| `id` | `Integer` | Yes | Primary Key, Serial | Unique message identifier |
| `user_id` | `UUID` | Yes | FK -> User.id, ON DELETE CASCADE | User associated with the message |
| `conversation_id` | `Integer` | Yes | FK -> Conversation.id, ON DELETE CASCADE | Conversation this message belongs to |
| `role` | `String` | Yes | Enum: 'user', 'assistant', 'tool' | Role of the message sender |
| `content` | `Text` | Yes | - | The message content |
| `created_at` | `DateTime` | Yes | Default: Now | Message creation time |

## Relationships
- **User -> Conversations**: One-to-Many. A user can have multiple conversations.
- **Conversation -> Messages**: One-to-Many. A conversation has multiple messages.
- **Message -> User**: Many-to-One. A message is associated with a user.

## Validation Rules
1. **Message Role**: Must be 'user', 'assistant', or 'tool'.
2. **Conversation/Message User ID**: Must correspond to an existing user.
