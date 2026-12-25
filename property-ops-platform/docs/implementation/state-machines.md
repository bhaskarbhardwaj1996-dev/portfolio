# State Machines for MVP Workflows

## Ticket State Machine

### Statuses
- NEW
- LOGGED
- TRIAGED
- ASSIGNED
- IN_PROGRESS
- PENDING_CUSTOMER
- RESOLVED
- CLOSED
- CANCELLED

### Allowed Transitions
- NEW -> LOGGED
- LOGGED -> TRIAGED
- TRIAGED -> ASSIGNED
- ASSIGNED -> IN_PROGRESS
- IN_PROGRESS -> PENDING_CUSTOMER
- PENDING_CUSTOMER -> RESOLVED
- RESOLVED -> CLOSED
- Any active state -> CANCELLED

### Transition Triggers
- Intake submission
- Manual triage
- Assignment action
- Status update by owner
- Customer confirmation

### Actor Allowed to Transition
- NEW -> LOGGED: Helpdesk Executive or Resident portal submit
- LOGGED -> TRIAGED: Helpdesk Executive or Property Manager
- TRIAGED -> ASSIGNED: Property Manager, Maintenance Lead, or Helpdesk Executive
- ASSIGNED -> IN_PROGRESS: Assigned owner
- IN_PROGRESS -> PENDING_CUSTOMER: Assigned owner
- PENDING_CUSTOMER -> RESOLVED: Assigned owner
- RESOLVED -> CLOSED: Supervisor or Property Manager

### Side Effects
- Update SLA clock
- Create assignment event if ownership changes
- Trigger notification to assignee and property team

### Notification Effects
- Ticket created -> acknowledgement to requester
- Assigned -> notification to assigned user
- Resolved -> notification to requester and property team

### Audit Effects
- Record previous state, new state, actor, reason, and timestamp for each transition

## Incident State Machine

### Statuses
- REPORTED
- REVIEWED
- ACTIONED
- MONITORING
- CLOSED
- CANCELLED

### Allowed Transitions
- REPORTED -> REVIEWED
- REVIEWED -> ACTIONED
- ACTIONED -> MONITORING
- MONITORING -> CLOSED
- Any active state -> CANCELLED

### Transition Triggers
- Incident submission
- Supervisor review
- Action plan creation
- Follow-up completion

### Actor Allowed to Transition
- REPORTED -> REVIEWED: Site Supervisor or Property Manager
- REVIEWED -> ACTIONED: Property Manager or Central Operations Head
- ACTIONED -> MONITORING: Assigned owner
- MONITORING -> CLOSED: Property Manager or Site Supervisor

### Side Effects
- Escalate urgent incidents immediately
- Create linked work orders if follow-up work is required
- Attach evidence and root-cause notes

### Notification Effects
- Critical incidents notify property leadership immediately
- Closure notifies relevant team members

### Audit Effects
- Record severity, escalation reason, evidence attached, and actor identity

## Work Order State Machine

### Statuses
- DRAFT
- OPEN
- ASSIGNED
- ACCEPTED
- IN_PROGRESS
- ON_HOLD
- COMPLETED
- VERIFIED
- CLOSED
- CANCELLED

### Allowed Transitions
- DRAFT -> OPEN
- OPEN -> ASSIGNED
- ASSIGNED -> ACCEPTED
- ACCEPTED -> IN_PROGRESS
- IN_PROGRESS -> ON_HOLD
- ON_HOLD -> IN_PROGRESS
- IN_PROGRESS -> COMPLETED
- COMPLETED -> VERIFIED
- VERIFIED -> CLOSED
- Any active state -> CANCELLED

### Transition Triggers
- Work order creation
- Assignment
- Acceptance by assignee
- Progress update
- Proof submission
- Verification action

### Actor Allowed to Transition
- DRAFT -> OPEN: Property Manager or Maintenance Lead
- OPEN -> ASSIGNED: Maintenance Lead or Property Manager
- ASSIGNED -> ACCEPTED: Assigned technician or vendor
- IN_PROGRESS -> COMPLETED: Assigned technician or vendor
- COMPLETED -> VERIFIED: Property Manager or Site Supervisor
- VERIFIED -> CLOSED: Property Manager or Maintenance Lead

### Side Effects
- Create or update assignment record
- Require proof attachment for safety-related or high-value work
- Trigger SLA checks on due time changes

### Notification Effects
- Assignment -> assignee notification
- Completion -> property team notification
- Verification -> requester or resident notification if applicable

### Audit Effects
- Record owner change, due date change, proof submission, and verification outcome

## Assignment State Machine

### Statuses
- PENDING
- ASSIGNED
- ACCEPTED
- REJECTED
- IN_PROGRESS
- COMPLETED
- CANCELLED

### Allowed Transitions
- PENDING -> ASSIGNED
- ASSIGNED -> ACCEPTED
- ASSIGNED -> REJECTED
- ACCEPTED -> IN_PROGRESS
- IN_PROGRESS -> COMPLETED
- REJECTED -> ASSIGNED
- Any active state -> CANCELLED

### Transition Triggers
- Assignment creation
- Assignee decision
- Work order progress
- Retry after rejection

### Actor Allowed to Transition
- PENDING -> ASSIGNED: Assignment engine or manager
- ASSIGNED -> ACCEPTED or REJECTED: Assignee
- REJECTED -> ASSIGNED: Assignment engine or manager
- IN_PROGRESS -> COMPLETED: Assigned user or vendor

### Side Effects
- Reassignment after rejection triggers a new assignment event
- Pass/reject reason is stored for analytics and audit

### Notification Effects
- Acceptance -> notify property team
- Rejection -> notify operations lead and trigger reassignment attempt

### Audit Effects
- Record reason codes, assignee history, and retry count

## Preventive Task State Machine

### Statuses
- SCHEDULED
- OPEN
- ASSIGNED
- IN_PROGRESS
- DEFERRED
- COMPLETED
- CLOSED

### Allowed Transitions
- SCHEDULED -> OPEN
- OPEN -> ASSIGNED
- ASSIGNED -> IN_PROGRESS
- IN_PROGRESS -> COMPLETED
- IN_PROGRESS -> DEFERRED
- DEFERRED -> OPEN
- COMPLETED -> CLOSED
- Any active state -> CANCELLED

### Transition Triggers
- Schedule generation
- Assignment selection
- Work action
- Deferral due to asset unavailability

### Actor Allowed to Transition
- SCHEDULED -> OPEN: Maintenance Lead or scheduler job
- OPEN -> ASSIGNED: Maintenance Lead
- ASSIGNED -> IN_PROGRESS: Assigned technician
- IN_PROGRESS -> COMPLETED: Assigned technician
- DEFERRED -> OPEN: Maintenance Lead or Supervisor

### Side Effects
- Prevent duplicate open tasks for the same recurrence cycle
- Create upcoming task reminders before due date

### Notification Effects
- Scheduled task -> notify assigned technician
- Deferred -> notify supervisor and maintenance lead

### Audit Effects
- Record completion, deferral reason, and assignment changes
