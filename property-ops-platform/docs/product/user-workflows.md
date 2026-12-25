# User Workflows

This document defines the core operational workflows that the MVP must support end to end. The intent is to make daily property operations visible, accountable, and easy to execute without relying on spreadsheets or manual follow-up.

## 1. Resident Complaint Creation

- Purpose: Capture a resident-reported issue in a structured way so it can be routed, tracked, and closed.
- Trigger: A resident submits a complaint through the resident portal or a helpdesk intake form.
- Actors: Resident, helpdesk executive, property manager, site supervisor, technician.
- Required input fields:
  - Property or unit reference
  - Issue category
  - Description of problem
  - Priority level
  - Preferred contact method
  - Photos or attachments if available
  - Requested completion target
- Status transitions:
  - New -> Triaged -> Assigned -> In Progress -> Pending Customer/Third Party -> Resolved -> Closed
- Business rules:
  - A complaint must be tied to a valid property.
  - High-severity safety issues must be flagged immediately.
  - The system must preserve the resident’s original description and all updates.
- Notifications:
  - Resident receives acknowledgement within minutes.
  - Assigned owner and property team receive assignment notification.
- SLA checkpoints:
  - First acknowledgement within 15 minutes for urgent issues.
  - Initial triage within 1 business hour for standard complaints.
- Failure/exception cases:
  - If the property is not recognized, the case is held for manual validation.
  - If the resident cannot be contacted, the case remains open with a follow-up note.
- Closure conditions:
  - The issue is resolved, the resident confirms closure, and the final update is recorded.

## 2. Helpdesk Ticket Logging

- Purpose: Standardize incoming operational requests so they can be categorized and routed consistently.
- Trigger: A call, email, WhatsApp message, or portal submission is received by the helpdesk team.
- Actors: Helpdesk executive, property manager, site supervisor, maintenance lead.
- Required input fields:
  - Source channel
  - Reported by name and contact
  - Property and location
  - Summary and description
  - Category and urgency
  - Optional asset or unit reference
- Status transitions:
  - New -> Logged -> Triaged -> Assigned -> In Progress -> Resolved -> Closed
- Business rules:
  - Every ticket must have an owner before it becomes active.
  - Tickets with safety, security, or water leak tags require priority review.
  - Duplicate tickets should be linked to the original case rather than creating a new work item.
- Notifications:
  - Helpdesk team receives confirmation of logging.
  - Assigned team receives ticket assignment.
- SLA checkpoints:
  - Ticket logged within 5 minutes of receipt.
  - Initial triage within 1 business hour.
- Failure/exception cases:
  - Missing property details are flagged for follow-up.
  - Repeated duplicate reports are merged.
- Closure conditions:
  - Resolution is documented, owner confirms closure, and the ticket is marked complete.

## 3. Site Incident Reporting

- Purpose: Record site-level incidents such as outages, security events, or building safety matters.
- Trigger: A supervisor, security lead, or on-site staff reports an incident.
- Actors: Site supervisor, property manager, central operations head, helpdesk executive.
- Required input fields:
  - Incident type
  - Date and time
  - Location
  - Severity
  - Description and immediate impact
  - Safety risk flag
  - Photos or evidence
- Status transitions:
  - Reported -> Reviewed -> Actioned -> Monitoring -> Closed
- Business rules:
  - High-severity incidents require immediate escalation.
  - Incidents must be linked to the relevant property and asset where possible.
  - Follow-up actions must be assigned within the same workflow.
- Notifications:
  - Property leadership gets notified immediately for critical incidents.
  - Relevant teams receive task updates during the incident lifecycle.
- SLA checkpoints:
  - Critical incident acknowledgement within 10 minutes.
  - Initial action plan within 30 minutes.
- Failure/exception cases:
  - If the reported incident lacks evidence, it remains open for follow-up.
  - If the incident spans multiple areas, separate work items may be created.
- Closure conditions:
  - Root cause is documented, corrective action is completed, and the incident is formally closed.

## 4. Technician Assignment

- Purpose: Ensure the right internal technician is assigned quickly and fairly.
- Trigger: A new work order is created or a ticket is routed to maintenance.
- Actors: Maintenance lead, site supervisor, technician.
- Required input fields:
  - Work order category
  - Required skill or trade
  - Property location and access constraints
  - Priority and due time
  - Current technician availability
- Status transitions:
  - Unassigned -> Assigned -> Accepted -> In Progress -> On Hold -> Completed
- Business rules:
  - Internal assignment is preferred when a qualified technician is available.
  - The system should use skill match and current workload before assigning.
  - Assignment must be visible to the assigned technician and the property team.
- Notifications:
  - Technician receives assignment notification.
  - Supervisor receives confirmation once the assignment is accepted.
- SLA checkpoints:
  - Assignment made within 30 minutes for urgent work.
  - First response within 60 minutes for normal priority work.
- Failure/exception cases:
  - If no internal technician is available, the workflow moves to vendor routing.
  - If a technician rejects the assignment, the system reassigns after a short hold period.
- Closure conditions:
  - The technician accepts the task, work is completed, and the update is recorded.

## 5. Vendor Assignment

- Purpose: Route work to an external service partner when the internal team cannot handle it.
- Trigger: A work order requires a trade, specialist skill, or external support.
- Actors: Maintenance lead, property manager, vendor, site supervisor.
- Required input fields:
  - Category and required trade
  - Service window
  - Property access information
  - Estimated scope and urgency
  - Preferred or approved vendor list
- Status transitions:
  - Pending Vendor -> Assigned -> Accepted -> Arrived -> In Progress -> Completed -> Closed
- Business rules:
  - Vendors must be approved for the relevant trade and property type.
  - Assignments should prefer vendors with the best recent completion record and availability.
  - Vendor acceptance must be captured before work starts.
- Notifications:
  - Vendor receives dispatch details.
  - Property team receives dispatch confirmation.
- SLA checkpoints:
  - Vendor dispatch within 2 hours for urgent work.
  - Vendor acceptance or rejection within 30 minutes of dispatch.
- Failure/exception cases:
  - If the vendor declines, the system routes to the next approved vendor.
  - If access is blocked, the work is put on hold and the property team is notified.
- Closure conditions:
  - Vendor submits completion proof and the property team confirms the outcome.

## 6. Escalation for Overdue Work

- Purpose: Ensure unresolved or delayed work does not slip silently.
- Trigger: A work item exceeds its due time or SLA warning threshold.
- Actors: System, maintenance lead, property manager, central operations head.
- Required input fields:
  - Current status
  - Due time and elapsed time
  - Owner and assignment history
  - Escalation level
- Status transitions:
  - Active -> Warning -> Escalated -> Breached -> Closed
- Business rules:
  - Escalation is automatic after warning thresholds are reached.
  - Repeated breaches must notify the next leadership layer.
  - Escalation must create an audit trail and a visible task for follow-up.
- Notifications:
  - Assigned owner receives warning.
  - Supervisor and operations lead receive escalation notices.
- SLA checkpoints:
  - Warning at 70 percent of SLA time.
  - Escalation at 90 percent.
  - Breach at 100 percent or after miss.
- Failure/exception cases:
  - If the item is on hold, escalation is paused until the blocker is cleared.
  - If the owner is unavailable, the system escalates to the backup owner.
- Closure conditions:
  - The work is completed, re-scheduled, or formally closed with a reason.

## 7. Work Order Completion with Proof

- Purpose: Confirm completion objectively and preserve evidence for audit and billing support.
- Trigger: A technician or vendor marks a work order as complete.
- Actors: Technician, vendor, site supervisor, property manager.
- Required input fields:
  - Completion status
  - Completion timestamp
  - Summary of work done
  - Photos, notes, or signature proof
  - Material used if relevant
- Status transitions:
  - In Progress -> Completed -> Verified -> Closed
- Business rules:
  - Completion cannot be finalized without proof attached for high-value or safety-related work.
  - The property team must verify completion before final closure.
- Notifications:
  - Property team receives completion update.
  - Resident or requester gets closure notice if applicable.
- SLA checkpoints:
  - Verification within 1 business day for standard work.
  - Same-day verification for urgent work.
- Failure/exception cases:
  - If proof is missing, the status remains pending verification.
  - If the work is incomplete, it returns to In Progress with a rejection reason.
- Closure conditions:
  - Proof is attached, verification is complete, and the work order is closed.

## 8. Preventive Maintenance Task Generation

- Purpose: Create recurring maintenance tasks before equipment or property conditions deteriorate.
- Trigger: A recurring maintenance schedule is due or a new preventive plan is created.
- Actors: Maintenance lead, site supervisor, technician.
- Required input fields:
  - Property and asset reference
  - Maintenance type
  - Frequency
  - Last completed date
  - Assigned trade and due window
- Status transitions:
  - Scheduled -> Open -> Assigned -> In Progress -> Completed -> Closed
- Business rules:
  - The system should generate tasks automatically based on the maintenance calendar.
  - Recurring tasks should not be duplicated if the previous cycle is still open.
  - Preventive work should be visible in the property and portfolio dashboard.
- Notifications:
  - Assigned technician receives scheduled task notice.
  - Supervisor receives upcoming due list.
- SLA checkpoints:
  - Task generation at least 7 days before due date for routine tasks.
  - Immediate action for safety-critical preventive work.
- Failure/exception cases:
  - If the asset is unavailable, the task remains deferred with a reason.
  - If no owner is assigned, it stays unassigned for follow-up.
- Closure conditions:
  - The task is completed and recorded against the relevant asset or property.

## 9. Central Command Monitoring Across Multiple Properties

- Purpose: Give operations leaders a portfolio-level view of live issues, risks, and overdue work.
- Trigger: A user opens the command center view or a threshold is crossed.
- Actors: Central operations head, company admin, property managers.
- Required input fields:
  - Portfolio scope
  - Property filters
  - Severity or SLA thresholds
  - Team or vendor filters
- Status transitions:
  - Dashboard view -> Review -> Action -> Escalation -> Resolved
- Business rules:
  - The command center should show open work, overdue items, escalations, and site health indicators.
  - Filters should support property, region, team, and severity views.
  - Leadership can drill into specific properties and work items from the dashboard.
- Notifications:
  - Daily summary and exception alerts for overdue or critical items.
  - Immediate alert for breached SLA thresholds.
- SLA checkpoints:
  - Portfolio summary refreshed at least every 5 minutes.
  - Critical issues visible on the command center immediately.
- Failure/exception cases:
  - If data is delayed, the dashboard should show a stale-data indicator.
  - If a property is offline, its status should remain visible with a warning flag.
- Closure conditions:
  - Open issues are addressed, assigned, or formally accepted as deferred with rationale.
