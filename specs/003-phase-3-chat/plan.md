# Implementation Plan: Phase III AI Chatbot with MCP

**Branch**: `003-phase-3-chat` | **Date**: 2025-12-30 | **Spec**: [specs/003-phase-3-chat/spec.md](../spec.md)
**Input**: Feature specification from `specs/003-phase-3-chat/spec.md`

## Summary

Integrate an AI-powered chatbot into the web application, allowing users to manage tasks through natural language. This involves building a stateless chat API, persisting conversation history in the database, implementing an MCP (Model Context Protocol) server with 5 task management tools, and using Gemini 2.5 Flash with function calling for natural language understanding and tool invocation.

## Technical Context

**Language/Version**: Python 3.13+ (Backend), TypeScript 5+ (Frontend)
**Primary Dependencies**: FastAPI, Next.js 15+, SQLModel, Better Auth, Tailwind CSS, Gemini 2.5 Flash, MCP SDK
**Storage**: PostgreSQL (Neon Serverless) for tasks, users, and conversation history
**Testing**: pytest (Backend), Jest/RTL (Frontend)
**Target Platform**: Web (Vercel/Railway)
**Project Type**: Full-stack Web (Monorepo) with AI Integration
**Performance Goals**: AI response within 3 seconds for simple commands
**Constraints**: Stateless chat API, Gemini API rate limits (15 RPM, 1M TPM)
**Scale/Scope**: Multi-user conversational task management

## Constitution Check

- **Stateless Services**: Verified (Section 5.1). Chat endpoint will be stateless.
- **AI Stack**: Gemini 2.5 Flash, function calling, API key via ENV var (Section 2.3).
- **Chat UI**: Custom React components (Section 2.3).
- **MCP Server**: Official SDK, 5 tools, stateless (Section 2.3).
- **Database**: New tables for conversations and messages, with user_id FK (Section 3.3).
- **Testing**: 80% coverage on chatbot business logic (Section 3.5).

## Project Structure

### Documentation

```text
specs/003-phase-3-chat/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
└── contracts/
    └── api-mcp.md
```

### Source Code (Updated Monorepo)

```text
/
├── backend/
│   ├── main.py (updated with chat endpoint)
│   ├── models.py (updated with Conversation, Message)
│   ├── services/
│   │   └── chat_service.py # Logic for Gemini interaction, MCP tool execution
│   └── mcp_server/         # New directory for MCP tool definitions
├── frontend/
│   ├── app/
│   │   └── chat/           # New chat page/route
│   ├── components/
│   │   └── chat/           # New chat components (Message, ChatInput, etc.)
│   └── lib/
│       └── api.ts (updated for chat endpoint)
└── docker-compose.yml (potentially updated for local Gemini/MCP if needed)
```

**Structure Decision**: Monorepo as per Constitution, with new directories for chat-specific backend services and frontend components.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |