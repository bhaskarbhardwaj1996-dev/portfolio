# Testing Strategy for MVP

## Testing Goals
The MVP testing strategy should prove that the platform is safe for pilot use, works under normal operations, and does not leak tenant data or create inconsistent workflow states.

## Unit Tests
- Domain logic for ticket triage, assignment routing, SLA threshold detection, and work order state transitions.
- Validation rules for required fields, due date logic, and proof requirements.
- Permission helper logic for scope checks and role-based actions.

## Integration Tests
- API transactions for creating and updating tickets, incidents, work orders, and assignments.
- Persistence and migration correctness for PostgreSQL schemas.
- Queue worker behavior for notifications and escalation jobs.
- File upload and storage integration with signed URL flows.

## RBAC Tests
- Verify that each role can access only permitted resources.
- Confirm that tenant-scoped routes reject cross-company access attempts.
- Validate that privileged actions require the correct role and audit entry.

## Tenant Isolation Tests
- Create two companies and verify that records from one are not returned for the other.
- Confirm property-level access restrictions and shared-portfolio behavior.
- Validate cross-tenant reassignments are blocked unless explicitly allowed.

## Workflow Tests
- Happy path: ticket -> assignment -> progress -> resolved -> closed.
- Incident path: reported -> reviewed -> actioned -> closed.
- Work order path: created -> assigned -> completed -> verified -> closed.
- Preventive task path: scheduled -> assigned -> completed -> closed.

## API Contract Tests
- Verify request bodies, response models, and status codes for each documented endpoint.
- Ensure that auth and role requirements are enforced consistently.
- Use contract tests to keep the web app aligned with backend changes.

## Smoke Tests
- Login and route to dashboard.
- Create a ticket and verify it appears in the property list.
- Assign a work order and confirm assignment notification appears.
- Upload proof and verify completion state changes.
- Trigger an SLA warning and verify escalation visibility.

## Pilot Acceptance Tests
- A property manager can log a complaint, assign it, and close it with evidence.
- A helpdesk executive can route an incoming ticket without manual database access.
- A supervisor can review and close a safety-related incident.
- A maintenance lead can create a preventive task and see it on the dashboard.
- A central operations head can view overdue items and escalations across properties.
