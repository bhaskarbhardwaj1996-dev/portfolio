# Roles and Permissions

This document defines the MVP role model for the platform. The goal is to keep access simple, enforce clear ownership, and ensure that actions with operational impact are auditable.

## Common Principles

- Access is role-based and property-scoped.
- Users can only view and act on properties or work items they are permitted to access.
- Sensitive operations such as role changes, reassignment across companies, and closure of critical work require audit logging.
- The platform should default to least-privilege access.

## 1. Super Admin

- What they can view: All portfolios, properties, work items, users, vendors, and system configuration.
- What they can create: Any record in the system, including users and company-level settings.
- What they can edit: Any record, including assignment rules and role assignments.
- What they can assign: Any work item to any internal or external actor.
- What they can approve: High-impact workflow decisions and platform-level configuration changes.
- What they can close: Any work item, including escalated or breached cases.
- What is restricted: No unrestricted deletion of audit history or compliance records.
- Actions requiring audit logging: Role changes, user provisioning, company-level configuration changes, broad reassignment, and any deletion or export of sensitive records.

## 2. Company Admin

- What they can view: All properties and users within their company scope.
- What they can create: Properties, users, vendor records, and standard work templates.
- What they can edit: Company-level settings, property metadata, and user profiles within scope.
- What they can assign: Work orders and tickets to property teams and approved vendors.
- What they can approve: Property-level onboarding changes and workflow template updates.
- What they can close: Work items within their permitted properties, subject to policy rules.
- What is restricted: They cannot change platform-wide roles or access beyond their company boundary.
- Actions requiring audit logging: User creation, role assignment changes, vendor approvals, and major workflow changes.

## 3. Central Operations Head

- What they can view: All properties in the portfolio, open issues, overdue work, SLA breaches, and dashboards.
- What they can create: High-level operational tasks, escalation cases, and command-center follow-ups.
- What they can edit: Priority, escalation status, assignment owner, and operational notes for any visible work item.
- What they can assign: Work to property managers, maintenance leads, site supervisors, and vendors.
- What they can approve: Escalations, urgent reassignments, and cross-property work prioritization.
- What they can close: Work items that are overdue, escalated, or require executive resolution.
- What is restricted: They cannot alter company-wide security settings or delete audit history.
- Actions requiring audit logging: Cross-property reassignment, SLA breach overrides, and closure of high-severity work.

## 4. Property Manager

- What they can view: All work and property data for their assigned properties.
- What they can create: Work orders, incidents, and service requests within their assigned properties.
- What they can edit: Work details, due dates, priorities, and assignment notes within scope.
- What they can assign: Internal staff, technicians, and approved vendors for their properties.
- What they can approve: Routine work approvals, vendor dispatches, and reassignments within the property.
- What they can close: Work items for their assigned properties once the work is verified.
- What is restricted: They cannot access unrelated properties or change platform security policies.
- Actions requiring audit logging: Reassignments across teams, vendor dispatch changes, and closure of safety-related work.

## 5. Site Supervisor

- What they can view: Work items, incidents, and preventive tasks for their assigned site or sites.
- What they can create: Site incidents, local task requests, and follow-up notes.
- What they can edit: Site-level work details, time estimates, and task notes.
- What they can assign: Technicians and local support staff for work at the site.
- What they can approve: On-site completion status and simple work order verification.
- What they can close: Work items that are completed and validated at the site level.
- What is restricted: They cannot reassign work outside their site scope or change company-level settings.
- Actions requiring audit logging: Reassignment to a different team, closure of incidents, and changes to safety-related tasks.

## 6. Helpdesk Executive

- What they can view: Tickets, complaints, and issue intake records assigned to the helpdesk queue.
- What they can create: New tickets, complaints, and incident intake records.
- What they can edit: Ticket details, source information, and initial triage fields.
- What they can assign: Tickets to property teams, supervisors, or maintenance leads.
- What they can approve: Initial ticket categorization and routing decisions.
- What they can close: Low-risk tickets that are resolved and confirmed by the assigned team.
- What is restricted: They cannot directly close critical incidents without supervisory approval.
- Actions requiring audit logging: Ticket reassignment, duplicate merge actions, and closure of escalated cases.

## 7. Maintenance Lead

- What they can view: All maintenance work, technician assignments, and vendor activity within their scope.
- What they can create: Work orders, preventive maintenance schedules, and maintenance templates.
- What they can edit: Work order scope, owner, due date, and maintenance details.
- What they can assign: Technicians and vendors for maintenance work.
- What they can approve: Vendor dispatches, reassignment requests, and preventive maintenance plans.
- What they can close: Maintenance tasks that are completed and verified.
- What is restricted: They cannot alter unrelated property settings or user roles.
- Actions requiring audit logging: Assignment changes, vendor approval decisions, and closure of high-priority maintenance work.

## 8. Technician

- What they can view: Assigned work orders, preventive tasks, and their own activity history.
- What they can create: Progress updates, completion notes, and proof submissions for assigned work.
- What they can edit: Work status, progress notes, and time records for assigned tasks.
- What they can assign: No one by default; they can request reassignment or handoff.
- What they can approve: They can approve their own completion submission only if the workflow allows it.
- What they can close: They can mark work as complete, but final closure may require supervisor or property-team verification.
- What is restricted: They cannot view other technicians’ private work unless explicitly shared, and they cannot alter unrelated records.
- Actions requiring audit logging: Rejection of assignments, completion proof submission, and changes to safety-related status.

## 9. Vendor

- What they can view: Work orders assigned to them and their own dispatch history.
- What they can create: Completion updates, photos, and service notes for assigned jobs.
- What they can edit: Only the status and completion details of assigned work.
- What they can assign: No one; they can only acknowledge or reject assigned work.
- What they can approve: They can accept or reject assigned dispatches.
- What they can close: They can submit completed work, but final closure is controlled by the client team.
- What is restricted: They cannot view unrelated portfolio data or create new internal tasks.
- Actions requiring audit logging: Acceptance or rejection of assignments, completion submission, and any deviation from agreed scope.

## 10. Resident or Tenant

- What they can view: Their own complaints, service requests, and resolution updates.
- What they can create: New complaints and service requests tied to their property or unit.
- What they can edit: Their own submitted content before it is assigned or closed.
- What they can assign: No one.
- What they can approve: They can confirm resolution when prompted.
- What they can close: They can request closure or confirm completion of their own reported issue.
- What is restricted: They cannot view other residents’ cases or internal operational notes.
- Actions requiring audit logging: Creation of a new complaint, changes to a reported issue, and confirmation of closure.

## 11. Auditor or Compliance Reviewer

- What they can view: Work history, audit logs, status changes, approvals, and evidence records across permitted scope.
- What they can create: No operational work items by default.
- What they can edit: No operational records; they may add review notes only.
- What they can assign: No one.
- What they can approve: No operational actions.
- What they can close: No operational actions.
- What is restricted: They cannot modify work data, delete evidence, or alter access controls.
- Actions requiring audit logging: Any access to sensitive logs, export of records, or review note additions tied to compliance investigations.
