# Build Kickoff Plan

## Goal
This plan translates the approved MVP scope into a practical implementation sequence for a small team. The aim is to reach a safe pilot-ready baseline without overbuilding features that are not needed for the first production release.

## Assumption
The approved MVP is a multi-tenant property operations platform focused on tickets, incidents, work orders, vendors, preventive maintenance, SLA tracking, and auditability. The first implementation milestone is a single-company pilot environment with 2 to 3 properties.

## Implementation Order
1. Foundation and scaffolding
   - Create the monorepo structure, shared tooling, CI, Docker Compose, and local environment.
   - Stand up PostgreSQL, Redis, object storage emulator, and the API/web baseline.
2. Multi-tenant identity and authorization
   - Integrate Auth0, map Auth0 roles to internal app roles, and establish company-scoped access checks.
3. Core master data
   - Implement companies, portfolios, properties, users, vendors, and basic lookup data.
4. Intake workflows
   - Build ticket and incident creation, triage, comments, and attachment handling.
5. Work order execution
   - Implement work orders, assignment flow, status updates, completion proof, and simple verification.
6. Preventive and operational automation
   - Add preventive tasks, recurring schedules, SLA timers, escalation, and notifications.
7. Pilot hardening
   - Complete audit trail, RBAC tests, tenant isolation tests, performance basics, and seeded demo data.

## Sprint-Wise Milestones

### Sprint 1 - Project Scaffold and Core Platform
- Deliver the monorepo, shared TypeScript config, linting, formatting, CI, Docker Compose, and environment variables.
- Deliver starter Next.js web app and NestJS API shell.
- Deliver PostgreSQL migrations, Redis connection, and health endpoints.
- Must exist before Sprint 2 starts: working local dev environment, CI, and baseline deployment scripts.

### Sprint 2 - Identity, Tenant Boundaries, and Master Data
- Deliver Auth0 login, session handling, role mapping, and company-scoped request context.
- Deliver companies, portfolios, properties, users, vendor master data, and seed scripts.
- Deliver audit event infrastructure and base CRUD APIs.
- Must exist before Sprint 3 starts: authenticated users can only access permitted company data and audit logging is active.

### Sprint 3 - Ticket and Incident Intake
- Deliver ticket creation, triage, status updates, attachments, comments, and basic routing.
- Deliver incident reporting, severity flags, and evidence attachments.
- Deliver initial notification queue integration for intake events.
- Must exist before Sprint 4 starts: tickets and incidents can be created and viewed in a property-scoped workflow with persisted audit history.

### Sprint 4 - Work Orders and Assignment Engine
- Deliver work order creation, owner assignment, reassignment, progress updates, and completion proof capture.
- Deliver the first-pass assignment engine using skill, workload, and property context.
- Deliver work order state transitions and basic validation.
- Must exist before Sprint 5 starts: a work order can move through assignment and completion states without manual database edits.

### Sprint 5 - Preventive Maintenance and Vendor Flow
- Deliver preventive task generation, recurring schedules, and vendor dispatch handling.
- Deliver vendor acceptance and completion proof submission.
- Deliver file upload integration to object storage.
- Must exist before Sprint 6 starts: preventive tasks can be generated and vendor work can be tracked from assignment to completion.

### Sprint 6 - SLA, Escalation, and Notifications
- Deliver SLA timers, escalation triggers, breach reasons, and command-center visibility.
- Deliver durable notification processing for assignment, escalation, and completion events.
- Deliver dashboard queries for open work, overdue items, and incident summaries.
- Must exist before Sprint 7 starts: overdue and escalated items are visible and actionable to the correct roles.

### Sprint 7 - Hardening and Pilot Readiness
- Deliver RBAC and tenant isolation tests, load-safe query patterns, backup/restore verification, and support diagnostics.
- Deliver admin protections, API contract tests, and reproducible seed data.
- Must exist before Sprint 8 starts: the platform is reliable enough for pilot use and critical risks are contained.

### Sprint 8 - Pilot Validation and Demo Readiness
- Deliver pilot onboarding data, user training scripts, support checklist, and smoke test runs.
- Deliver a polished demo flow for complaint intake, assignment, completion proof, and escalation.
- Exit criteria: the core pilot workflow is usable end to end by a non-technical operations user.

## Dependencies Between Modules
- Authentication must exist before any role-dependent API or UI route is used.
- Properties and users must exist before tickets, incidents, work orders, or preventive tasks can be created.
- Tickets and incidents should exist before work orders are created from them.
- Vendors and assignments must exist before vendor dispatch and completion workflows are exercised.
- Audit infrastructure must exist before any state change is accepted as a business event.

## Technical Risks
- Tenant-scoped access mistakes could expose data across companies.
- Assignment logic may become too complex for MVP if it tries to optimize too early.
- File uploads and object storage integration can slow down delivery if not isolated early.
- Notification delivery failures may create false confidence without queue-based retries.
- Incomplete state machine discipline can cause inconsistent workflow behavior.

## Testing Checkpoints
- End of Sprint 2: auth and tenant isolation tests pass.
- End of Sprint 3: ticket and incident happy path tests pass.
- End of Sprint 4: work order assignment and proof submission tests pass.
- End of Sprint 5: vendor flow and file upload tests pass.
- End of Sprint 6: SLA and escalation tests pass.
- End of Sprint 7: RBAC, tenant isolation, and smoke tests pass.

## Demo Checkpoints
- Sprint 3 demo: a resident complaint is logged, triaged, assigned, and acknowledged.
- Sprint 4 demo: a work order is assigned to an internal technician and marked complete with proof.
- Sprint 5 demo: a vendor is dispatched and submits completion evidence.
- Sprint 6 demo: an overdue item escalates and appears on the command dashboard.
- Sprint 8 demo: the full pilot flow is demonstrated end to end with seeded data.
