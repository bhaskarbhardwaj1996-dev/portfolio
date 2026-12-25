# Assignment and Escalation Engine

This document describes the MVP operational engine for routing work to the right person or vendor, escalating unresolved work, and preserving a clear audit trail.

## 1. Operating Principles

- The engine should be simple enough for a small team to run reliably.
- Assignment decisions should use clear rules first, then fallback logic when no direct match is available.
- Every routing and escalation decision must create an auditable event.
- The system should prefer the fastest practical path to resolution while keeping accountability visible.

## 2. Issue Categorization

Work items should be categorized at intake using a combination of user input and rule-based classification.

- Categories:
  - Plumbing
  - Electrical
  - HVAC
  - Carpentry and general repairs
  - Security and access
  - Cleaning and housekeeping
  - Water leak or flooding
  - Safety or life-safety incident
  - General facilities request
- Classification logic:
  - Use the selected category when provided.
  - If the category is missing, infer from keywords in the description and attached photos.
  - If classification confidence is low, route to the helpdesk queue for manual triage.
- Outcome:
  - Every work item gets a category, severity, and required skill tag.

## 3. Skill-Based Assignment

Once categorized, the system should select the best available owner.

- Assignment priority order:
  1. Assigned property team or site supervisor
  2. Qualified in-house technician with matching skill
  3. Approved vendor with matching trade
  4. Manual escalation to maintenance lead or operations head
- Matching factors:
  - Skill match
  - Property location
  - Current workload
  - Availability status
  - Previous completion quality
  - Vendor approval status
- Assignment score:
  - The engine may score candidates using a simple weighted model, but the MVP should keep it understandable and transparent.

## 4. In-House Technician Routing

- Preferred when the required skill exists internally and the technician is available.
- Routing rules:
  - If a specific technician is already assigned to the property and has the right skill, prefer that person.
  - If multiple qualified technicians are available, use round robin to balance load.
  - If the assigned technician is unavailable, the system should route to the next qualified option.
- Round robin behavior:
  - The engine should rotate among eligible technicians for routine work.
  - High-priority or safety-related work should skip the rotation if a specialist is clearly required.

## 5. Vendor Routing

- Vendor routing is used when the work requires a specialist trade, external capacity, or a contract partner.
- Routing rules:
  - Prefer approved vendors for the relevant trade and property type.
  - If a preferred vendor is unavailable, route to the next approved vendor.
  - If no approved vendor is available, create a manual follow-up task for the maintenance lead.
- Vendor fairness:
  - For standard repeatable work, the system can rotate among approved vendors with similar capability.

## 6. Rejection and Pass Handling

- If a technician or vendor rejects or passes on an assignment, the engine should act quickly.
- Rules:
  - A pass or rejection should trigger a short retry window.
  - The system should log the reason and the time of the decision.
  - After one pass/reject, the next eligible candidate should be attempted automatically.
  - After a second pass/reject, the work should be escalated to the maintenance lead or property manager.
- Reassignment rules:
  - Manual reassignment is allowed for business reasons, but it must be logged.
  - Reassignments should preserve the original work history and add an explicit reason.

## 7. Reassignment Rules

- Reassignment is allowed when:
  - The assigned person rejects the work.
  - The owner is unavailable for a defined period.
  - The category changes.
  - The issue is escalated due to SLA risk.
  - The property team requests a different person or vendor.
- Reassignment protections:
  - Reassignment should not erase the existing history.
  - The system should preserve the original due time unless a new due date is explicitly set.

## 8. Escalation Timers

The MVP should use simple, visible timers rather than a complex rules engine.

- Urgent or safety issues:
  - Assignment within 15 minutes
  - First response within 30 minutes
  - Escalation at 60 minutes if still unassigned
- High priority issues:
  - Assignment within 30 minutes
  - First response within 60 minutes
  - Escalation at 90 minutes if still unassigned
- Standard issues:
  - Assignment within 2 hours
  - First response within 4 hours
  - Escalation at 6 hours if still unassigned
- Preventive maintenance tasks:
  - Generated ahead of due date and assigned within the defined maintenance window

## 9. SLA Warning Thresholds

- Warning threshold: 70 percent of SLA time elapsed
- Escalation threshold: 90 percent of SLA time elapsed
- Breach: 100 percent of SLA time elapsed or missed due time
- Behavior:
  - Warning creates a visible alert to the owner.
  - Escalation notifies the next level of management.
  - Breach creates a formal SLA exception record.

## 10. Breach Behavior

When an SLA is breached:
- The item moves to an escalated state.
- The system sends a notification to the owner, supervisor, and operations lead.
- The item remains visible on the command dashboard until addressed.
- A reason code should be captured for the breach.
- The breach should be reviewable later for coaching and process improvement.

## 11. Audit Events

The engine should emit events for each critical action:
- Work item created
- Categorized
- Assigned
- Rejected or passed
- Reassigned
- SLA warning triggered
- Escalated
- Closed
- Completion proof submitted
- Completion verified

Each event should record:
- Timestamp
- Actor
- Target item
- Previous and new state
- Reason or note
- Source of action

## 12. Edge Cases

- No qualified technician is available: route to vendor or escalate to maintenance lead.
- Multiple properties share the same issue type: assign by property-specific team first, then portfolio-level fallback.
- The property is inaccessible: mark the task as pending access and notify the site team.
- The work is incomplete after the first visit: return to in progress with a rejection note and new due time.
- Duplicate reports arrive: link them to the original work item rather than creating duplicates.
- Safety issue is reported after business hours: trigger immediate escalation and notify the on-call owner if configured.
- Vendor acceptance is delayed: reopen the dispatch with a retry timer and notify the operations lead.
