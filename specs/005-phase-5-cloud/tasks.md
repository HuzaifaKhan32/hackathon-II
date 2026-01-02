# Tasks: Phase V Cloud-Native Event-Driven

## Phase 1: Setup & Initial Configuration

- [ ] T001 Update `backend/pyproject.toml` to add Dapr SDK for Python and Kafka client (if needed, Dapr should abstract).
- [ ] T002 Update `frontend/package.json` to add any new UI components or libraries for advanced features (e.g., date picker).
- [ ] T003 Add `KAFKA_BROKERS` and Dapr related environment variables to the root `.env` template.
- [ ] T004 Create `dapr/components/` directory for Dapr component YAML files.
- [ ] T005 Create `recurring_task_service/` and `notification_service/` directories for new microservices.
- [ ] T006 Create `.github/workflows/deploy.yml` for the CI/CD pipeline.
- [ ] T007 Update `helm/hackathon-todo-chart/values.yaml` with Dapr specific configurations (e.g., enable Dapr sidecars).
- [ ] T008 Update `backend/Dockerfile` and `frontend/Dockerfile` to include Dapr sidecar annotations (if necessary for local testing, or in Helm).

## Phase 2: Foundational Components (Schema & Event Definitions)

- [ ] T009 Update `backend/models.py` to add `priority` (enum), `tags` (list of strings), `due_date` (timestamp), `recurrence` (enum) fields to the `Task` model.
- [ ] T010 Create new SQLModel `TaskTag` and `TaskRecurrence` models in `backend/models.py`.
- [ ] T011 Generate and apply Alembic migrations for all new and updated tables in `backend/migrations/`.
- [ ] T012 Define Event Schemas for `task-events`, `reminders`, `task-updates` in `specs/005-phase-5-cloud/contracts/event-schemas.md` (new file).
- [ ] T013 Create `backend/services/dapr_client.py` to encapsulate Dapr interactions (Pub/Sub, Jobs API, State).

## Phase 3: User Story 1 - Advanced Task Management [US1]

**Goal**: As a power user, I want to organize tasks with priorities, tags, and recurrence so that I can manage a complex workload efficiently.
**Independent Test**: Create a task "Team Meeting" with priority "High", tag "Work", and recurrence "Weekly". Complete it. Verify a new task "Team Meeting" is created for next week.

- [ ] T014 Update `backend/services/task_service.py` to handle new task fields: priority, tags, due_date, recurrence.
- [ ] T015 Implement search logic in `backend/services/task_service.py` for keyword search across title and description.
- [ ] T016 Implement filter logic in `backend/services/task_service.py` by status, priority, tags, date range.
- [ ] T017 Implement sort logic in `backend/services/task_service.py` by due date, priority, creation date, alphabetical.
- [ ] T018 Update `backend/routes/tasks.py` to expose API endpoints for the new fields, search, filter, and sort functionalities.
- [ ] T019 Update `frontend/components/TaskForm.tsx` and `frontend/components/TaskItem.tsx` to include UI elements for priority, tags, due date (date picker), and recurrence.
- [ ] T020 Add UI components to the frontend dashboard for search input, filter dropdowns (status, priority, tags), and sort buttons.
- [ ] T021 Implement Recurring Tasks logic in `backend/services/recurring_task_logic.py` (new file) to auto-create the next occurrence on task completion.
- [ ] T022 Create comprehensive unit/integration tests for `backend/services/task_service.py` covering new fields, search, filter, sort, and recurrence logic.
- [ ] T023 Create frontend integration tests for new UI components and search/filter/sort interactions.

## Phase 4: User Story 2 - Event-Driven Reliability [US2]

**Goal**: As a system architect, I want services to communicate asynchronously via Kafka/Dapr so that the system is resilient to individual service failures.
**Independent Test**: Stop the "Notification Service". Create a task with a due date (generating a reminder event). Restart the Notification Service. Verify it consumes the pending event and schedules the notification.

- [ ] T024 Integrate Dapr Pub/Sub client in `backend/services/dapr_client.py` and use it to publish `task-events` (created, updated, completed, deleted) from `task_service.py`.
- [ ] T025 Implement publishing of `reminders` events from `backend/services/task_service.py` when tasks with `due_date` are created/updated.
- [ ] T026 Create `recurring_task_service/main.py` as a new microservice.
- [ ] T027 Implement `recurring_task_service` to subscribe to `task-events` (specifically "completed" events) via Dapr Pub/Sub and use Dapr State Management to track recurrence patterns.
- [ ] T028 Implement logic in `recurring_task_service` to create new tasks based on recurrence rules when a recurring task is completed.
- [ ] T029 Create `notification_service/main.py` as a new microservice.
- [ ] T030 Implement `notification_service` to subscribe to `reminders` events via Dapr Pub/Sub and trigger notifications (e.g., logging for now, email/browser push later).
- [ ] T031 Define `dapr/components/kafka-pubsub.yaml` for Dapr Pub/Sub component.
- [ ] T032 Define `dapr/components/statestore.yaml` for Dapr State Management component (PostgreSQL).
- [ ] T033 Define `dapr/components/kubernetes-secrets.yaml` for Dapr Secrets component.
- [ ] T034 Implement unit/integration tests for Dapr event publishing and consumption for `task-events` and `reminders`.

## Phase 5: User Story 3 - Automated Cloud Deployment [US3]

**Goal**: As a developer, I want my code changes to automatically deploy to the cloud cluster so that I can focus on coding rather than operations.
**Independent Test**: Push a commit to the `main` branch. Watch the GitHub Actions run. Verify the new image version is deployed to the Kubernetes cluster.

- [ ] T035 Set up a cloud Kubernetes cluster (Oracle OKE or DigitalOcean DOKS). Document cluster creation.
- [ ] T036 Install Dapr on the cloud Kubernetes cluster (`dapr init -k`).
- [ ] T037 Configure Kubernetes manifests for the new microservices (`recurring_task_service`, `notification_service`) in `helm/hackathon-todo-chart/templates/deployment.yaml`.
- [ ] T038 Update Helm charts to include Dapr sidecar injection for all services (`backend`, `frontend`, `mcp_server`, `recurring_task_service`, `notification_service`).
- [ ] T039 Create `.github/workflows/deploy.yml` for GitHub Actions to lint, test, build Docker images, push to registry, and deploy to the cloud Kubernetes cluster on push to `main`.
- [ ] T040 Integrate Dapr component YAMLs (`kafka-pubsub.yaml`, `statestore.yaml`, `kubernetes-secrets.yaml`) into the Helm chart or deploy them separately to the cluster.
- [ ] T041 Verify successful deployment to the cloud Kubernetes cluster and all services are running with Dapr sidecars.

## Phase 6: Polish & Cross-Cutting Concerns

- [ ] T042 Update `README.md` with detailed instructions for setting up Dapr components, Kafka, and deploying to the chosen cloud provider.
- [ ] T043 Update `backend/mcp_server/tools.py` for due dates, priorities, and tags.
- [ ] T044 Ensure 80%+ code coverage for backend services (including new microservices) and 70%+ for frontend.
- [ ] T045 Run linting and formatting tools for all new and modified code.
- [ ] T046 (Optional Bonus) Set up Prometheus and Grafana for monitoring the deployed services.

## Dependencies

- Phase 1: Setup & Initial Configuration → Phase 2: Foundational Components
- Phase 2: Foundational Components → Phase 3: User Story 1
- Phase 3: User Story 1 → Phase 4: User Story 2
- Phase 4: User Story 2 → Phase 5: User Story 3
- Phase 5: User Story 3 → Phase 6: Polish & Cross-Cutting Concerns

## Parallel Execution Opportunities

- **Frontend UI updates** (T019, T020) can be parallelized with **Backend API updates** (T014-T018).
- **New microservice development** (`recurring_task_service`, `notification_service` - T026-T030) can be parallelized once event schemas and Dapr client are defined.
- **Dapr component definitions** (T031-T033) can be done in parallel with service development.
- **CI/CD pipeline setup** (T039) can be started once Docker images are ready.
- **Cloud cluster setup** (T035) can be done in parallel with other development.

## Implementation Strategy

This phase will be implemented incrementally, starting with data model enhancements and event schema definitions. Advanced task management features will be integrated into the existing backend and frontend. Then, the event-driven architecture with Dapr and new microservices will be developed. Finally, the cloud deployment and CI/CD pipeline will be established, followed by thorough testing and polish.
