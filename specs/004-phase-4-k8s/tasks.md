# Tasks: Phase IV Kubernetes Deployment

## Phase 1: Setup

- [ ] T001 Create `helm/hackathon-todo-chart/` directory structure: `Chart.yaml`, `values.yaml`, `templates/`.
- [ ] T002 Create initial `Chart.yaml` for `hackathon-todo-chart` with name, version, and description.
- [ ] T003 Create `values.yaml` with placeholder values for image names/tags, service ports, replica counts, and resource requests/limits.
- [ ] T004 Create an initial `.dockerignore` file in the monorepo root (or respective service directories) to exclude unnecessary files from Docker builds.
- [ ] T005 Ensure `k8s/` and `helm/` are added to `.gitignore`.

## Phase 2: Foundational Components (Health Checks & Dockerfiles)

- [ ] T006 Implement `/health` endpoint in the `backend/` FastAPI application, returning `200 OK`. (Path: `backend/main.py`)
- [ ] T007 Implement `/health` endpoint in the `frontend/` Next.js application, returning `200 OK`. (Path: `frontend/app/api/health/route.ts` or similar).
- [ ] T008 [P] Create multi-stage `Dockerfile` for `backend/` using `python:3.13-slim` base image. Include builder and runtime stages. (Path: `backend/Dockerfile`)
- [ ] T009 [P] Create multi-stage `Dockerfile` for `frontend/` using `node:20-alpine` base image. Include builder and runtime stages. (Path: `frontend/Dockerfile`)
- [ ] T010 [P] Create multi-stage `Dockerfile` for the `mcp_server/` if it's a separate deployable unit (or integrate into backend Dockerfile if it's not). (Path: `backend/mcp_server/Dockerfile` or modify `backend/Dockerfile`).
- [ ] T011 Verify Dockerfiles build successfully for all services by running `docker build -t <image-name> .` in each service directory.

## Phase 3: User Story 1 - Local Cloud Simulation [US1]

**Goal**: As a developer, I want to deploy the entire application stack to a local Kubernetes cluster so that I can verify it works in a cloud-native environment before going to production.
**Independent Test**: Run `minikube start`, build images, `helm install`, and verify `kubectl get pods` shows all services running and healthy.

- [ ] T012 Create `templates/deployment.yaml` in `helm/hackathon-todo-chart/templates/` for the `backend` service, including image, container port, resource limits, and health probes.
- [ ] T013 Create `templates/deployment.yaml` for the `frontend` service in `helm/hackathon-todo-chart/templates/`, including image, container port, resource limits, and health probes.
- [ ] T014 Create `templates/deployment.yaml` for the `mcp_server` service in `helm/hackathon-todo-chart/templates/`, including image, container port, resource limits, and health probes.
- [ ] T015 Create `templates/service.yaml` in `helm/hackathon-todo-chart/templates/` for the `backend` (ClusterIP).
- [ ] T016 Create `templates/service.yaml` for the `frontend` (NodePort for Minikube access).
- [ ] T017 Use `kubectl-ai` to generate initial Kubernetes Deployment manifests for `todo-backend` and `todo-frontend` (if not done already as part of learning, then adapt to Helm template). Document commands in `specs/history/phase-4-aiops-commands.md`.
- [ ] T018 Install Minikube and start a new cluster (`minikube start --cpus=4 --memory=8192`).
- [ ] T019 Build Docker images inside Minikube's Docker daemon: `eval $(minikube docker-env); docker build -t todo-frontend:v1.0.0 ./frontend; docker build -t todo-backend:v1.0.0 ./backend; docker build -t todo-mcp:v1.0.0 ./backend/mcp_server/`.
- [ ] T020 Deploy the application using Helm: `helm install todo-app ./helm/hackathon-todo-chart -n hackathon-todo --create-namespace`.
- [ ] T021 Verify all pods are running and healthy using `kubectl get pods -n hackathon-todo` and `kubectl-ai "check status of all pods in hackathon-todo namespace"`. Document AIOps commands.

## Phase 4: User Story 2 - Containerized Efficiency [US2]

**Goal**: As a DevOps engineer, I want optimized Docker images for each service so that deployments are fast and secure.
**Independent Test**: Inspect the built images. Verify they are based on `alpine` or `slim` variants and do not contain build tools (like `gcc` or `node_modules` dev dependencies) in the final layer.

- [ ] T022 Refine Dockerfiles (`backend/Dockerfile`, `frontend/Dockerfile`, `backend/mcp_server/Dockerfile`) to ensure:
    - Non-root user.
    - Minimal base images (`slim`/`alpine`).
    - Exclude dev dependencies from final stage.
- [ ] T023 (Optional) Use `Gordon` to generate a Dockerfile for one of the services (e.g., FastAPI app), adapt if useful, and document command in `specs/history/phase-4-aiops-commands.md`.
- [ ] T024 Rebuild Docker images with optimizations and verify image sizes.

## Phase 5: User Story 3 - Configuration Management [US3]

**Goal**: As a developer, I want to manage configuration (URLs) and secrets (API Keys) separately from the code so that I can change environments without rebuilding images.
**Independent Test**: Change a value in `values.yaml` (e.g., a feature flag) and upgrade the Helm release. Verify the application picks up the change without code modification.

- [ ] T025 Create `templates/secret.yaml` in `helm/hackathon-todo-chart/templates/` for `todo-secrets` including `DATABASE_URL`, `GEMINI_API_KEY`, `BETTER_AUTH_SECRET` (base64 encoded).
- [ ] T026 Update `deployment.yaml` files to inject secrets into pod environment variables using `valueFrom: secretKeyRef`.
- [ ] T027 Create `templates/configmap.yaml` in `helm/hackathon-todo-chart/templates/` for non-sensitive configurations (if any specific ones are identified, otherwise this can be empty).
- [ ] T028 Verify secrets are correctly mounted/used in the running pods.

## Phase 6: Edge Cases & AIOps Integration

- [ ] T029 Configure liveness and readiness probes in all `deployment.yaml` files, pointing to the `/health` endpoints.
- [ ] T030 Test liveness probe functionality by manually killing a process inside a running pod and observing Kubernetes restart it.
- [ ] T031 Use `kagent "analyze cluster status"` to analyze the Minikube cluster health and document output in `specs/history/phase-4-aiops-commands.md`.
- [ ] T032 Test database connection from backend to external Neon PostgreSQL service within Kubernetes.
- [ ] T033 Implement basic error logging/handling for Kubernetes-specific issues (e.g., `ImagePullBackOff`, `CreateContainerConfigError`).

## Phase 7: Polish & Cross-Cutting Concerns

- [ ] T034 Update `README.md` with detailed Minikube setup, Docker build, and Helm deployment instructions.
- [ ] T035 Ensure all Phase III features (web form UI, chatbot) are fully functional within the Kubernetes deployment.
- [ ] T036 Document all AIOps commands used in `specs/history/phase-4-aiops-commands.md`.
- [ ] T037 Ensure Kubernetes manifests (Helm templates) adhere to best practices for labels, selectors, and naming conventions.

## Dependencies

- Phase 1: Setup → Phase 2: Foundational Components
- Phase 2: Foundational Components → Phase 3: User Story 1
- Phase 3: User Story 1 → Phase 4: User Story 2
- Phase 4: User Story 2 → Phase 5: User Story 3
- Phase 5: User Story 3 → Phase 6: Edge Cases & AIOps Integration
- Phase 6: Edge Cases & AIOps Integration → Phase 7: Polish & Cross-Cutting Concerns

## Parallel Execution Opportunities

- **Dockerfile creation** for different services (T008, T009, T010) can be parallelized.
- **Helm chart component creation** (T012, T013, T014, T015, T016) can be parallelized.
- **AIOps tool usage** (T017, T023, T031) can be done independently for learning/documentation.
- **Dockerfile refinement** (T022) can happen in parallel with initial Helm deployment setup.

## Implementation Strategy

The implementation will begin with establishing the foundational containerization and Helm chart structure. Then, the core deployment to Minikube will be tackled, ensuring all services are running. Subsequent phases will focus on optimizing images, securing configurations, and robust error handling within the Kubernetes environment. The final phase will ensure full functionality, comprehensive documentation, and adherence to quality standards.
