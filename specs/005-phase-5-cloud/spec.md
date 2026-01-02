# Feature Specification: Phase V Cloud Event-Driven

**Feature Branch**: `005-phase-5-cloud`
**Created**: 2025-12-30
**Status**: Draft
**Input**: User description: "Phase V (FINAL) of Evolution of Todo hackathon..."

## User Scenarios & Testing

### User Story 1 - Advanced Task Management (Priority: P1)

As a power user, I want to organize tasks with priorities, tags, and recurrence so that I can manage a complex workload efficiently.

**Why this priority**: Adds the "sticky" features that make the app viable for long-term use.

**Independent Test**: Create a task "Team Meeting" with priority "High", tag "Work", and recurrence "Weekly". Complete it. Verify a new task "Team Meeting" is created for next week.

**Acceptance Scenarios**:

1. **Given** a task with "Weekly" recurrence, **When** the user marks it as complete, **Then** the system automatically creates a clone of the task due 7 days later.
2. **Given** a list of tasks with mixed priorities, **When** the user filters by "High Priority", **Then** only high-priority tasks are displayed.

### User Story 2 - Event-Driven Reliability (Priority: P2)

As a system architect, I want services to communicate asynchronously via Kafka/Dapr so that the system is resilient to individual service failures.

**Why this priority**: Core architectural goal of Phase V (Cloud-Native/Microservices).

**Independent Test**: Stop the "Notification Service". Create a task with a due date (generating a reminder event). Restart the Notification Service. Verify it consumes the pending event and schedules the notification.

**Acceptance Scenarios**:

1. **Given** a new task is created, **When** the Backend publishes the `task-created` event, **Then** the Audit Service consumes it and logs the action.

### User Story 3 - Automated Cloud Deployment (Priority: P2)

As a developer, I want my code changes to automatically deploy to the cloud cluster so that I can focus on coding rather than operations.

**Why this priority**: Ensures continuous delivery and validates the CI/CD pipeline.

**Independent Test**: Push a commit to the `main` branch. Watch the GitHub Actions run. Verify the new image version is deployed to the Kubernetes cluster.

**Acceptance Scenarios**:

1. **Given** a valid code change pushed to `main`, **When** the CI/CD pipeline completes, **Then** the live application on the cloud cluster reflects the change without downtime.

### Edge Cases

- **Recurrence Logic**: Completing a daily task late (e.g., 2 days late). Next task should probably be scheduled for "tomorrow" relative to *now*, or preserve the original cadence. (Decision: Preserve original cadence).
- **Dapr Sidecar Failure**: If Dapr fails, the app should likely return 503 rather than hang.
- **Race Conditions**: Two services trying to update the same task simultaneously via events. (Dapr/Database locking handles this).
- **Notification Spam**: User setting 100 reminders. (Rate limits or capping reminders per user).

## Requirements

### Functional Requirements

- **FR-001**: The system MUST support Task Priorities (High, Medium, Low) and Tags/Categories.
- **FR-002**: The system MUST allow users to Search tasks by text and Filter by attributes (Status, Priority, Tags).
- **FR-003**: The system MUST support Recurring Tasks (Daily, Weekly, Monthly) that auto-regenerate upon completion.
- **FR-004**: The system MUST publish domain events (`task-created`, `task-completed`, etc.) to a Kafka topic via Dapr Pub/Sub.
- **FR-005**: The system MUST include a Recurring Task Service that consumes events to handle task regeneration.
- **FR-006**: The system MUST support Due Dates and schedule Reminders using the Dapr Jobs API.
- **FR-007**: The system MUST be deployed to a public Cloud Kubernetes provider (Oracle OKE or DigitalOcean DOKS).
- **FR-008**: The system MUST include a CI/CD pipeline (GitHub Actions) that builds and deploys on push to main.
- **FR-009**: The system MUST use Dapr Components to abstract all infrastructure dependencies (State, Pub/Sub, Secrets).
- **FR-010**: The system MUST secure all sensitive credentials using Kubernetes Secrets accessed via Dapr.

### Key Entities

- **Task Extensions**:
    - **Priority**: Enum (High, Medium, Low).
    - **Tags**: List<String>.
    - **Recurrence**: Enum (Daily, Weekly, Monthly).
    - **DueDate**: Timestamp.
- **Event**:
    - **Type**: String (e.g., `task.completed`).
    - **Payload**: JSON (Task Data).
    - **Timestamp**: ISO8601.

## Success Criteria

### Measurable Outcomes

- **SC-001**: 100% of functional requirements (Priorities, Tags, Recurrence, Search) work in the deployed cloud app.
- **SC-002**: CI/CD pipeline successfully deploys a change from `main` to the cloud cluster in under 10 minutes.
- **SC-003**: Dapr dashboard/logs show successful event publication and consumption between Backend and Worker services.
- **SC-004**: System handles a burst of 50 concurrent requests without crashing (demonstrating cloud scalability).
- **SC-005**: All secrets are successfully retrieved from Kubernetes Secrets via Dapr (no plain text configs).
