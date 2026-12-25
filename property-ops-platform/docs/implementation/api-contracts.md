# First-Pass API Contracts

## Assumption
These contracts are intentionally pragmatic for MVP implementation. They favor clear REST endpoints, simple request bodies, and enough detail for the initial API and UI slices.

## Auth

### POST /auth/login
- Purpose: authenticate a user with email and password or Auth0 exchange.
- Request body: { email, password }
- Response shape: { accessToken, refreshToken, user: { id, email, fullName, role, companyId } }
- Auth requirement: none
- Role requirement: none
- Audit requirement: no

### POST /auth/logout
- Purpose: invalidate the current session or refresh token.
- Request body: { refreshToken? }
- Response shape: { success: true }
- Auth requirement: authenticated
- Role requirement: any
- Audit requirement: no

### GET /auth/me
- Purpose: return the current signed-in user profile and effective permissions.
- Response shape: { user, permissions, companyId }
- Auth requirement: authenticated
- Role requirement: any
- Audit requirement: no

## Companies and Properties

### GET /companies
- Purpose: list companies visible to the current user.
- Response shape: { items: [{ id, name, slug, status }] }
- Auth requirement: authenticated
- Role requirement: super admin or company admin
- Audit requirement: no

### POST /companies
- Purpose: create a new company.
- Request body: { name, slug, settings }
- Response shape: { id, name, slug, status }
- Auth requirement: authenticated
- Role requirement: super admin
- Audit requirement: yes

### GET /companies/:companyId/properties
- Purpose: list properties for a company.
- Response shape: { items: [{ id, name, code, status, portfolioId }] }
- Auth requirement: authenticated
- Role requirement: company-scoped role with property visibility
- Audit requirement: no

### POST /companies/:companyId/properties
- Purpose: create a property.
- Request body: { name, code, address, portfolioId, propertyType }
- Response shape: { id, name, code, status }
- Auth requirement: authenticated
- Role requirement: company admin or property manager
- Audit requirement: yes

## Tickets

### GET /tickets
- Purpose: list tickets in the current user’s scope.
- Query params: status, propertyId, assigneeId, priority, search
- Response shape: { items: [{ id, propertyId, summary, status, priority, createdAt, assignedToId }] }
- Auth requirement: authenticated
- Role requirement: any role with ticket visibility
- Audit requirement: no

### POST /tickets
- Purpose: create a new ticket.
- Request body: { propertyId, sourceChannel, category, severity, priority, summary, description, requestedCompletionAt }
- Response shape: { id, status, propertyId, summary }
- Auth requirement: authenticated
- Role requirement: helpdesk executive, property manager, site supervisor, resident portal user
- Audit requirement: yes

### PATCH /tickets/:id
- Purpose: update ticket fields or status.
- Request body: { status, assignedToId, priority, category, note }
- Response shape: { id, status, assignedToId, updatedAt }
- Auth requirement: authenticated
- Role requirement: property-scoped role with edit rights
- Audit requirement: yes

### POST /tickets/:id/comments
- Purpose: add a comment to a ticket.
- Request body: { body }
- Response shape: { id, body, createdAt, authorId }
- Auth requirement: authenticated
- Role requirement: any user with ticket access
- Audit requirement: yes for operational updates

## Incidents

### GET /incidents
- Purpose: list incidents in scope.
- Response shape: { items: [{ id, propertyId, incidentType, severity, status, createdAt }] }
- Auth requirement: authenticated
- Role requirement: property-scoped operations roles
- Audit requirement: no

### POST /incidents
- Purpose: create an incident report.
- Request body: { propertyId, incidentType, severity, location, description, safetyRisk }
- Response shape: { id, status, severity, createdAt }
- Auth requirement: authenticated
- Role requirement: site supervisor, property manager, helpdesk executive
- Audit requirement: yes

### PATCH /incidents/:id
- Purpose: update incident status and action details.
- Request body: { status, assignedToId, note }
- Response shape: { id, status, updatedAt }
- Auth requirement: authenticated
- Role requirement: property manager or site supervisor
- Audit requirement: yes

## Work Orders

### GET /work-orders
- Purpose: list work orders in scope.
- Response shape: { items: [{ id, propertyId, status, priority, assignedToId, dueAt }] }
- Auth requirement: authenticated
- Role requirement: any operations role with work visibility
- Audit requirement: no

### POST /work-orders
- Purpose: create a new work order.
- Request body: { propertyId, ticketId?, incidentId?, category, priority, summary, dueAt, assignedToId? }
- Response shape: { id, status, propertyId, dueAt }
- Auth requirement: authenticated
- Role requirement: property manager, maintenance lead, site supervisor
- Audit requirement: yes

### PATCH /work-orders/:id
- Purpose: update work order progress or ownership.
- Request body: { status, assignedToId, dueAt, note }
- Response shape: { id, status, assignedToId, updatedAt }
- Auth requirement: authenticated
- Role requirement: owner, supervisor, or manager with scope
- Audit requirement: yes

### POST /work-orders/:id/proof
- Purpose: upload completion evidence for a work order.
- Request body: { fileId, note, completedAt }
- Response shape: { id, proofAttached: true, completedAt }
- Auth requirement: authenticated
- Role requirement: assigned technician, vendor, or supervisor
- Audit requirement: yes

## Assignments

### POST /assignments
- Purpose: create or update a work-item assignment.
- Request body: { workItemType, workItemId, assigneeType, assigneeId, reason }
- Response shape: { id, status, assigneeId, workItemId }
- Auth requirement: authenticated
- Role requirement: property manager, maintenance lead, or supervisor
- Audit requirement: yes

### PATCH /assignments/:id
- Purpose: accept, reject, or reassign an assignment.
- Request body: { status, reason }
- Response shape: { id, status, updatedAt }
- Auth requirement: authenticated
- Role requirement: assignee or approving manager
- Audit requirement: yes

## Vendors

### GET /vendors
- Purpose: list approved vendors in scope.
- Response shape: { items: [{ id, name, trade, approvalStatus, status }] }
- Auth requirement: authenticated
- Role requirement: operations or admin role
- Audit requirement: no

### POST /vendors
- Purpose: register a new vendor.
- Request body: { name, trade, contactName, contactEmail, contactPhone, approvalStatus }
- Response shape: { id, name, trade, approvalStatus }
- Auth requirement: authenticated
- Role requirement: company admin or property manager
- Audit requirement: yes

### PATCH /vendors/:id/approval
- Purpose: approve or suspend a vendor.
- Request body: { approvalStatus, reason }
- Response shape: { id, approvalStatus }
- Auth requirement: authenticated
- Role requirement: company admin or maintenance lead
- Audit requirement: yes

## Notifications

### GET /notifications
- Purpose: list notifications for the current user.
- Response shape: { items: [{ id, eventType, status, createdAt, payload }] }
- Auth requirement: authenticated
- Role requirement: any
- Audit requirement: no

### PATCH /notifications/:id/read
- Purpose: mark a notification as read.
- Request body: { read: true }
- Response shape: { id, status: "read" }
- Auth requirement: authenticated
- Role requirement: any
- Audit requirement: no
