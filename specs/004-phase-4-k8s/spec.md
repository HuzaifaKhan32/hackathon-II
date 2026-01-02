# Feature Specification: Phase IV Kubernetes Deployment

**Feature Branch**: `004-phase-4-k8s`
**Created**: 2025-12-30
**Status**: Draft
**Input**: User description: "$ARGUMENTS"

## Clarifications

### Session 2025-12-30

- Q: Database Persistence Strategy for K8s → A: **External Neon DB** (Connect pods to the existing cloud database via Secrets). The system will remain stateless; no local PostgreSQL StatefulSet will be deployed.

## User Scenarios & Testing

### User Story 1 - Local Cloud Simulation (Priority: P1)

As a developer, I want to deploy the entire application stack to a local Kubernetes cluster so that I can verify it works in a cloud-native environment before going to production.

**Why this priority**: Validates the architectural shift from monolithic/local dev to microservices/orchestrated.

**Independent Test**: Run `minikube start`, build images, `helm install`, and verify `kubectl get pods` shows all services running and healthy.

**Acceptance Scenarios**:

1. **Given** a fresh Minikube cluster, **When** the developer runs the deployment script (Helm install), **Then** all services (Frontend, Backend, MCP) start up, pass health checks, and reach "Running" state.
2. **Given** the application is running, **When** the developer kills a backend pod (`kubectl delete pod ...`), **Then** Kubernetes automatically restarts a new pod to replace it.

### User Story 2 - Containerized Efficiency (Priority: P2)

As a DevOps engineer, I want optimized Docker images for each service so that deployments are fast and secure.

**Why this priority**: Production readiness requires small, secure, and efficient images (multi-stage builds).

**Independent Test**: Inspect the built images. Verify they are based on `alpine` or `slim` variants and do not contain build tools (like `gcc` or `node_modules` dev dependencies) in the final layer.

**Acceptance Scenarios**:

1. **Given** the Dockerfiles, **When** the images are built, **Then** the final image size is significantly smaller than the build stage (e.g., <200MB for Python backend).

### User Story 3 - Configuration Management (Priority: P2)

As a developer, I want to manage configuration (URLs) and secrets (API Keys) separately from the code so that I can change environments without rebuilding images.

**Why this priority**: 12-Factor App principle; essential for security and portability.

**Independent Test**: Change a value in `values.yaml` (e.g., a feature flag) and upgrade the Helm release. Verify the application picks up the change without code modification.

**Acceptance Scenarios**:

1. **Given** a running deployment, **When** the `DATABASE_URL` secret is updated and pods restarted, **Then** the backend connects to the new database instance.

### Edge Cases

- **Resource Starvation**: Pods requesting more memory than Minikube has (should fail to schedule).
- **Startup Latency**: Services taking too long to start (Readiness probes should delay traffic).
- **Secret Missing**: Deploying without creating the `todo-secrets` secret first (Pods should fail to start with `CreateContainerConfigError`).
- **Image Pull Error**: Typo in image tag (Pod status `ImagePullBackOff`).

## Requirements

### Functional Requirements

- **FR-001**: The system MUST be containerized using Docker with multi-stage builds for Frontend and Backend.
- **FR-002**: The system MUST be deployable to a Kubernetes cluster (Minikube) using Helm Charts.
- **FR-003**: All services MUST expose a `/health` endpoint that returns HTTP 200 OK when ready.
- **FR-004**: The system MUST use Kubernetes Liveness and Readiness probes to manage pod health.
- **FR-005**: The system MUST inject sensitive configuration (DB URLs, API Keys) via Kubernetes Secrets.
- **FR-006**: The system MUST define Resource Requests and Limits (CPU/Memory) for all pods.
- **FR-007**: The system MUST use a dedicated namespace `hackathon-todo` for all resources.
- **FR-008**: The deployment MUST include a Service definition to expose the Frontend to the host (NodePort or Minikube tunnel).
- **FR-009**: The Backend service MUST be accessible to the Frontend via internal Cluster DNS (e.g., `http://todo-backend`).

### Key Entities

- **Docker Image**:
    - **Frontend**: `todo-frontend:v1.0.0`
    - **Backend**: `todo-backend:v1.0.0`
- **Helm Chart**: `hackathon-todo-chart` containing:
    - `deployment.yaml`
    - `service.yaml`
    - `secret.yaml`
    - `configmap.yaml`
- **Kubernetes Resources**:
    - **Namespace**: `hackathon-todo`
    - **Deployment**: `todo-backend`, `todo-frontend`
    - **Service**: `todo-backend` (ClusterIP), `todo-frontend` (NodePort/LoadBalancer)
    - **Secret**: `todo-secrets`

## Success Criteria

### Measurable Outcomes

- **SC-001**: Run `helm install` -> All pods reach `Ready` state (1/1) within 2 minutes.
- **SC-002**: Frontend is accessible in browser via `minikube service todo-frontend` URL.
- **SC-003**: Backend API successfully connects to the external Neon PostgreSQL database (verified via logs).
- **SC-004**: Liveness probes successfully detect simulated failure (killing app process) and restart container within 30 seconds.
- **SC-005**: Docker images are built successfully and use multi-stage architecture (verified by Dockerfile inspection).