# Recommended Repository Structure

## Monorepo Layout
```text
apps/
  web/
  api/
packages/
  ui/
  config/
  types/
  eslint-config/
  tsconfig/
infra/
  docker/
  terraform/
  deploy/
```

## What Belongs Where

### apps/web
Purpose: the Next.js frontend for property operations, dashboards, intake forms, work item views, and admin screens.
Why: the web app owns UI state, route-level permissions, and client-side form handling. It should depend on shared packages for UI primitives and types.

### apps/api
Purpose: the NestJS backend for business logic, CRUD APIs, workflow state transitions, RBAC enforcement, file handling, queue consumers, and WebSocket events.
Why: the backend is the system of record and should own domain behavior, validation, persistence, and integration boundaries.

### packages/ui
Purpose: reusable UI components such as tables, forms, status badges, dialogs, and page shells.
Why: shared UI primitives reduce duplication and keep the web app and future admin portals consistent.

### packages/config
Purpose: shared runtime configuration, feature flags, env parsing, and cross-app configuration helpers.
Why: environment-driven settings should be centralized to avoid drift between web and API.

### packages/types
Purpose: shared TypeScript types, DTOs, enums, request/response shapes, and domain type definitions.
Why: the API and web app should share common contracts to reduce mismatches and integration bugs.

### packages/eslint-config
Purpose: shared lint rules and formatting conventions.
Why: consistent code quality matters for a small team and reduces review friction.

### packages/tsconfig
Purpose: shared TypeScript compiler settings and path aliases.
Why: the monorepo should use one consistent TypeScript baseline across apps and packages.

### infra
Purpose: Docker Compose files, deployment manifests, environment templates, and infrastructure-as-code.
Why: deployment and operating environments should be treated as first-class parts of the implementation, not an afterthought.

## Package Boundaries
- The frontend should not contain business rules that belong in the domain layer.
- The API should own all authorization decisions, persistence operations, and workflow transitions.
- Shared packages should stay generic and reusable; domain-specific logic should remain in the API.
- Infrastructure files should be versioned alongside the code so environments are reproducible.

## Implementation Notes
- Keep the initial repository lean. Avoid creating many small packages before the first vertical slice is working.
- Put API-facing DTOs in the shared types package only when they are consumed by both apps.
- Keep UI-specific styling utilities in the web app unless there is clear reuse.
