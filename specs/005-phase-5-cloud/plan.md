# Implementation Plan: Phase V Cloud Event-Driven

**Branch**: `005-phase-5-cloud` | **Date**: 2025-12-30 | **Spec**: [specs/005-phase-5-cloud/spec.md](../spec.md)
**Input**: Feature specification from `specs/005-phase-5-cloud/spec.md`

## Summary

Implement advanced features such as recurring tasks, due dates, reminders, priorities, tags, search, and filtering. Transition the architecture to be fully event-driven using Kafka (abstracted by Dapr Pub/Sub) and deploy the entire system to a cloud Kubernetes cluster (Oracle OKE/DigitalOcean DOKS) with a GitHub Actions-based CI/CD pipeline.

## Technical Context

**Language/Version**: Python 3.13+ (Backend/MCP/Services), TypeScript 5+ (Frontend)
**Primary Dependencies**: FastAPI, Next.js 15+, SQLModel, Better Auth, Tailwind CSS, Gemini 2.5 Flash, MCP SDK, Dapr, Kafka (Redpanda)
**Storage**: PostgreSQL (Neon Serverless), Dapr State Management
**Testing**: pytest (Backend), Jest/RTL (Frontend), Integration tests for Dapr/Kafka
**Target Platform**: Cloud Kubernetes (Oracle OKE / DigitalOcean DOKS)
**Project Type**: Microservices (Monorepo) on Cloud-Native Event-Driven Orchestration
**Performance Goals**: Responsive UI, real-time event processing
**Constraints**: Stateless services, Dapr for all infrastructure interaction, GitHub Actions for CI/CD.
**Scale/Scope**: Production-ready, cloud-scale todo application with advanced features.

## Constitution Check

- **Event Streaming**: Verified (Section 2.5 - Kafka, Topics, Consumer Groups).
- **Distributed Runtime**: Verified (Section 2.5 - Dapr building blocks: Pub/Sub, State, Jobs API, Secrets).
- **Cloud Deployment**: Verified (Section 2.5 - Oracle OKE / DigitalOcean DOKS, CI/CD).
- **Advanced Features**: Covered by functional requirements in spec.
- **Monorepo**: Verified (Section 5.3).
- **Stateless Services**: Verified (Section 5.1).

## Project Structure

### Documentation (this feature)

```text
specs/005-phase-5-cloud/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
└── contracts/
    ├── api-mcp.md
    ├── event-schemas.md   # New artifact
```

### Source Code (repository root - additions/modifications)

```text
/
├── backend/
│   ├── services/
│   │   ├── task_service.py (updated)
│   │   └── dapr_client.py   # New Dapr client for Pub/Sub, Jobs API, State
│   └── models.py (updated with recurrence, priority, tags)
├── frontend/
│   ├── components/ (updated for advanced features)
│   ├── lib/
│   │   └── api.ts (updated for new API calls)
│   └── app/
│       └── dashboard/ (updated for new UI elements)
├── dapr/
│   └── components/       # Dapr component YAMLs (Pub/Sub, State, Secrets)
├── recurring_task_service/ # New microservice
│   ├── main.py
│   ├── models.py
│   └── Dockerfile
├── notification_service/   # New microservice
│   ├── main.py
│   ├── models.py
│   └── Dockerfile
├── .github/workflows/
│   └── deploy.yml          # CI/CD pipeline
└── helm/hackathon-todo-chart/ (updated for new services, Dapr, cloud deployment)
```

**Structure Decision**: Expansion of the monorepo with new microservices for event consumers, a Dapr components directory, and CI/CD workflow files.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |