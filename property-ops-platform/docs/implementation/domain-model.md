# Domain Model for MVP Implementation

## Aggregate Roots

### Company
Represents the tenant boundary for the platform. All other business objects are scoped to a company.
- Owns: portfolios, properties, users, vendors, work items, audit events.
- Key invariants: one company cannot access another company’s records without explicit cross-tenant authorization.

### Property
Represents a physical site or operational unit.
- Owns: tickets, incidents, work orders, preventive tasks, attachments.
- Key invariants: every work item must reference a property within the same company.

### User
Represents an internal operator, manager, or client-facing user.
- Owns: created work items, assignments, comments, and audit activity.
- Key invariants: each user must have at least one role and a company scope.

### Vendor
Represents an external service partner.
- Owns: dispatch history and completion submissions.
- Key invariants: a vendor must be approved for the relevant trade before it can accept work.

### Ticket
Represents a reported issue, complaint, or service request coming from a resident, helpdesk intake, or site team.
- Owns: comments, attachments, assignment history, and SLA state.
- Key invariants: a ticket must be linked to a valid property and cannot be closed without a resolution note.

### Incident
Represents a significant operational event such as a safety issue, outage, or security event.
- Owns: evidence attachments, follow-up actions, and escalation state.
- Key invariants: high-severity incidents require immediate escalation and audit capture.

### WorkOrder
Represents structured maintenance or operational work that requires ownership and closure.
- Owns: assignment records, completion proof, verification state, and history.
- Key invariants: work cannot be finally closed without completion proof when required by policy.

### PreventiveTask
Represents recurring preventive maintenance that should be generated on a schedule.
- Owns: recurrence metadata and execution history.
- Key invariants: duplicate open tasks for the same cycle should be prevented.

### Assignment
Represents the current routing decision for a work item or task.
- Owns: assignee, status, acceptance, rejection, and reassignment history.
- Key invariants: an assignment must remain linked to the original work item even after reassignment.

## Core Domain Objects
- Comment: free-form update tied to a work item and actor.
- Attachment: file reference tied to an entity and uploader.
- AuditEvent: immutable record of meaningful state changes or sensitive actions.
- Notification: outbound message record for assignment, escalation, or completion updates.
- SLAThreshold: simple rule definition used by the workflow engine for due-time warnings and escalation.

## Ownership Boundaries
- Company-owned objects: companies, portfolios, users, vendors, role mappings, audit events, and tenant-wide settings.
- Property-owned objects: tickets, incidents, work orders, preventive tasks, attachments, and property-level comments.
- User-owned objects: comments, submissions, and personal assignment acknowledgements.
- Cross-entity coordination objects: assignments and notifications belong to a specific work item and a specific assignee.

## Status Enums
- TicketStatus: NEW, LOGGED, TRIAGED, ASSIGNED, IN_PROGRESS, PENDING_CUSTOMER, RESOLVED, CLOSED, CANCELLED.
- IncidentStatus: REPORTED, REVIEWED, ACTIONED, MONITORING, CLOSED, CANCELLED.
- WorkOrderStatus: DRAFT, OPEN, ASSIGNED, ACCEPTED, IN_PROGRESS, ON_HOLD, COMPLETED, VERIFIED, CLOSED, CANCELLED.
- AssignmentStatus: PENDING, ASSIGNED, ACCEPTED, REJECTED, IN_PROGRESS, COMPLETED, CANCELLED.
- PreventiveTaskStatus: SCHEDULED, OPEN, ASSIGNED, IN_PROGRESS, DEFERRED, COMPLETED, CLOSED.
- Priority: LOW, MEDIUM, HIGH, URGENT, CRITICAL.

## Key Invariants
- Every ticket, incident, work order, and preventive task belongs to exactly one company and one property.
- A work item cannot be assigned to a vendor that is not approved for the relevant trade.
- High-severity or safety-related work must create an escalation event and notify leadership.
- A work order cannot be marked closed without a verification step when proof is required.
- Reassignment must preserve the original history and add a new audit event.
- Soft-deleted records must not be used in active workflows.

## Relationships
- Company has many portfolios, properties, users, vendors, and audit events.
- Property belongs to a company and has many tickets, incidents, work orders, and preventive tasks.
- Ticket may generate one or more work orders.
- Incident may generate one or more work orders and one or more follow-up tasks.
- WorkOrder belongs to a property and may be linked to a ticket or incident.
- Assignment links a work item to an internal user or vendor.
- Attachment belongs to one parent entity and one uploader.
- AuditEvent references the actor and the target business object.

## Domain Events
- TicketCreated
- TicketAssigned
- TicketStatusChanged
- IncidentReported
- IncidentEscalated
- WorkOrderCreated
- WorkOrderAssigned
- WorkOrderCompleted
- WorkOrderVerified
- PreventiveTaskGenerated
- PreventiveTaskCompleted
- AssignmentRejected
- AssignmentReassigned
- SLAWarningTriggered
- SLABreached
- AuditEntryRecorded
