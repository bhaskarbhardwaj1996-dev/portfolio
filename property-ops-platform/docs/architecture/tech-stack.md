# Recommended MVP-to-Production Tech Stack

This document recommends a single practical stack for the MVP and the first production phase. The goal is to move quickly, keep the team productive, and avoid unnecessary complexity.

## Recommended Stack

- Frontend: Next.js with TypeScript and Tailwind CSS
- Backend: NestJS with TypeScript
- Database: PostgreSQL
- Queue and jobs: BullMQ with Redis
- Real-time layer: WebSocket-based updates through the backend, with optional Socket.IO for lightweight live status syncing
- Authentication: Auth0 for enterprise-ready authentication, SSO, and role-based access control
- Object and file storage: AWS S3-compatible storage
- Hosting: AWS for the production footprint, with Vercel used only for frontend hosting if desired
- Observability: OpenTelemetry, structured logs, Sentry, and CloudWatch or a managed equivalent
- Developer workflow: GitHub, Docker Compose, ESLint, Prettier, Jest, Playwright, and GitHub Actions

## Why This Stack

- It is strong enough for production and supports a small team well.
- TypeScript is used end to end, which reduces context switching and helps keep the platform maintainable.
- PostgreSQL and Redis are mature, well-supported choices for operations data and background processing.
- The stack supports future growth without requiring a platform rewrite.

## Implementation Notes

### Frontend
- Use Next.js for a fast web app experience with server-side rendering where useful.
- Keep the UI simple and operations-focused with a responsive layout for desktop and tablet use.
- Use React Query or equivalent for API state management and caching.

### Backend
- Use NestJS for clear module boundaries, validation, and maintainable service logic.
- Use REST endpoints for standard actions and WebSockets for live status updates.
- Keep domain logic organized around properties, work items, users, vendors, and audit history.

### Database
- Use PostgreSQL as the system of record.
- Store work items, users, vendors, properties, tasks, and audit records in relational tables.
- Use proper indexes for property, status, due date, SLA, and owner queries.

### Queue and Jobs
- Use BullMQ with Redis for notification sending, escalation processing, background imports, file processing, and recurring task generation.
- Keep background jobs idempotent and retry-safe.

### Real-Time Layer
- Use WebSockets for live task updates, assignment changes, and dashboard refreshes.
- Keep the real-time layer lightweight and focused on operational events rather than full chat or collaboration.

### Authentication
- Use Auth0 for secure sign-in, multi-factor authentication, and tenant-aware authorization.
- Keep role mapping explicit and simple for the MVP.

### Storage
- Store photos, completion proof, and documents in S3-compatible storage.
- Save only metadata and access references in the database.

### Hosting
- Run the backend and worker services on AWS managed infrastructure.
- Keep the frontend on a managed hosting platform for fast deployment and easy rollback.
- Use environment-based configuration and infrastructure-as-code from the start.

### Observability
- Capture structured logs, request traces, and error events.
- Monitor API latency, queue backlog, failed jobs, and SLA breach rates.
- Create alerting for critical incidents and downtime.

### Developer Workflow
- Use Docker Compose for local development.
- Run linting, tests, and type checks in CI.
- Keep a simple staging environment for business validation before production release.
