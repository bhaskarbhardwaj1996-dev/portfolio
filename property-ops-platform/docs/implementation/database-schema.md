# MVP Database Schema

## Design Principles
- Use PostgreSQL as the primary relational store.
- Use company_id as the primary tenant isolation field on all tenant-scoped tables.
- Keep audit columns consistent across all mutable tables.
- Avoid destructive deletes. Use deleted_at plus a soft-delete filter in queries.
- Make the schema ready for row-level security by ensuring tenant values are present on every table and not derived from joins only.

## Core Tables

### companies
- id: uuid, pk
- name: varchar(255), not null
- slug: varchar(100), unique, not null
- status: varchar(30), not null
- settings_json: jsonb, default {}
- created_at: timestamptz, not null
- updated_at: timestamptz, not null
- deleted_at: timestamptz, nullable
- Indexes: idx_companies_slug, idx_companies_status

### portfolios
- id: uuid, pk
- company_id: uuid, fk -> companies.id, not null
- name: varchar(255), not null
- status: varchar(30), not null
- created_at, updated_at, deleted_at
- Indexes: idx_portfolios_company_id

### properties
- id: uuid, pk
- company_id: uuid, fk -> companies.id, not null
- portfolio_id: uuid, fk -> portfolios.id, nullable
- name: varchar(255), not null
- code: varchar(100), nullable
- address_line_1, address_line_2, city, state, postal_code, country
- property_type: varchar(50), nullable
- status: varchar(30), not null
- created_at, updated_at, deleted_at
- Indexes: idx_properties_company_id, idx_properties_portfolio_id, idx_properties_status

### users
- id: uuid, pk
- company_id: uuid, fk -> companies.id, not null
- auth0_sub: varchar(255), unique, nullable
- email: varchar(255), not null
- full_name: varchar(255), not null
- phone: varchar(50), nullable
- role: varchar(50), not null
- status: varchar(30), not null
- last_seen_at: timestamptz, nullable
- created_at, updated_at, deleted_at
- Indexes: idx_users_company_id, idx_users_email, idx_users_role

### user_roles
- id: uuid, pk
- company_id: uuid, fk -> companies.id, not null
- user_id: uuid, fk -> users.id, not null
- role_name: varchar(50), not null
- granted_by: uuid, fk -> users.id, nullable
- granted_at: timestamptz, not null
- revoked_at: timestamptz, nullable
- Indexes: idx_user_roles_user_id, idx_user_roles_company_id

### vendors
- id: uuid, pk
- company_id: uuid, fk -> companies.id, not null
- name: varchar(255), not null
- trade: varchar(100), not null
- contact_name, contact_email, contact_phone
- approval_status: varchar(30), not null
- status: varchar(30), not null
- created_at, updated_at, deleted_at
- Indexes: idx_vendors_company_id, idx_vendors_trade, idx_vendors_status

### assets
- id: uuid, pk
- company_id: uuid, fk -> companies.id, not null
- property_id: uuid, fk -> properties.id, not null
- name: varchar(255), not null
- asset_type: varchar(100), nullable
- location: varchar(255), nullable
- status: varchar(30), not null
- created_at, updated_at, deleted_at
- Indexes: idx_assets_property_id, idx_assets_company_id

## Work Item Tables

### tickets
- id: uuid, pk
- company_id: uuid, fk -> companies.id, not null
- property_id: uuid, fk -> properties.id, not null
- created_by_id: uuid, fk -> users.id, nullable
- assigned_to_id: uuid, fk -> users.id, nullable
- vendor_id: uuid, fk -> vendors.id, nullable
- source_channel: varchar(50), not null
- category: varchar(100), not null
- severity: varchar(30), not null
- priority: varchar(30), not null
- summary: text, not null
- description: text, not null
- status: varchar(30), not null
- sla_due_at: timestamptz, nullable
- first_response_at: timestamptz, nullable
- resolved_at: timestamptz, nullable
- closed_at: timestamptz, nullable
- created_at, updated_at, deleted_at
- Indexes: idx_tickets_company_property, idx_tickets_status, idx_tickets_assigned_to, idx_tickets_sla_due_at

### incidents
- id: uuid, pk
- company_id: uuid, fk -> companies.id, not null
- property_id: uuid, fk -> properties.id, not null
- reported_by_id: uuid, fk -> users.id, nullable
- assigned_to_id: uuid, fk -> users.id, nullable
- incident_type: varchar(100), not null
- severity: varchar(30), not null
- location: varchar(255), nullable
- description: text, not null
- safety_risk: boolean, default false
- status: varchar(30), not null
- acknowledged_at: timestamptz, nullable
- escalated_at: timestamptz, nullable
- closed_at: timestamptz, nullable
- created_at, updated_at, deleted_at
- Indexes: idx_incidents_company_property, idx_incidents_status, idx_incidents_severity

### work_orders
- id: uuid, pk
- company_id: uuid, fk -> companies.id, not null
- property_id: uuid, fk -> properties.id, not null
- ticket_id: uuid, fk -> tickets.id, nullable
- incident_id: uuid, fk -> incidents.id, nullable
- created_by_id: uuid, fk -> users.id, nullable
- assigned_to_id: uuid, fk -> users.id, nullable
- vendor_id: uuid, fk -> vendors.id, nullable
- category: varchar(100), not null
- priority: varchar(30), not null
- summary: text, not null
- description: text, nullable
- status: varchar(30), not null
- due_at: timestamptz, nullable
- sla_due_at: timestamptz, nullable
- requires_proof: boolean, default false
- completion_note: text, nullable
- completed_at: timestamptz, nullable
- verified_at: timestamptz, nullable
- closed_at: timestamptz, nullable
- created_at, updated_at, deleted_at
- Indexes: idx_work_orders_company_property, idx_work_orders_status, idx_work_orders_due_at, idx_work_orders_assigned_to

### preventive_tasks
- id: uuid, pk
- company_id: uuid, fk -> companies.id, not null
- property_id: uuid, fk -> properties.id, not null
- asset_id: uuid, fk -> assets.id, nullable
- created_by_id: uuid, fk -> users.id, nullable
- assigned_to_id: uuid, fk -> users.id, nullable
- task_type: varchar(100), not null
- frequency: varchar(50), not null
- due_at: timestamptz, not null
- status: varchar(30), not null
- last_completed_at: timestamptz, nullable
- recurrence_key: varchar(100), nullable
- created_at, updated_at, deleted_at
- Indexes: idx_preventive_tasks_company_property, idx_preventive_tasks_due_at, idx_preventive_tasks_status

## Workflow and Audit Tables

### assignments
- id: uuid, pk
- company_id: uuid, fk -> companies.id, not null
- work_item_type: varchar(50), not null
- work_item_id: uuid, not null
- assignee_type: varchar(20), not null
- assignee_id: uuid, not null
- status: varchar(30), not null
- accepted_at: timestamptz, nullable
- rejected_at: timestamptz, nullable
- rejected_reason: text, nullable
- created_at, updated_at, deleted_at
- Indexes: idx_assignments_company_id, idx_assignments_work_item

### audit_events
- id: uuid, pk
- company_id: uuid, fk -> companies.id, not null
- actor_id: uuid, fk -> users.id, nullable
- target_type: varchar(50), not null
- target_id: uuid, not null
- action: varchar(80), not null
- previous_state: varchar(80), nullable
- new_state: varchar(80), nullable
- reason: text, nullable
- metadata_json: jsonb, default {}
- created_at, updated_at
- Indexes: idx_audit_events_company_target, idx_audit_events_created_at

### attachments
- id: uuid, pk
- company_id: uuid, fk -> companies.id, not null
- entity_type: varchar(50), not null
- entity_id: uuid, not null
- uploaded_by_id: uuid, fk -> users.id, nullable
- storage_key: text, not null
- file_name: varchar(255), not null
- mime_type: varchar(100), not null
- size_bytes: bigint, not null
- created_at, updated_at, deleted_at
- Indexes: idx_attachments_company_entity

### notifications
- id: uuid, pk
- company_id: uuid, fk -> companies.id, not null
- recipient_user_id: uuid, fk -> users.id, nullable
- channel: varchar(30), not null
- event_type: varchar(80), not null
- payload_json: jsonb, not null
- status: varchar(30), not null
- sent_at: timestamptz, nullable
- delivered_at: timestamptz, nullable
- created_at, updated_at, deleted_at
- Indexes: idx_notifications_recipient_status, idx_notifications_company_id

## Status Enums
Use database check constraints or application-level enums for the following values:
- status values for companies, properties, users, vendors, tickets, incidents, work orders, preventive tasks, assignments, and notifications.

## Soft Delete Rules
- All tenant-scoped tables should include deleted_at.
- Queries should default to filtering deleted_at IS NULL unless the caller explicitly requests tombstones.
- Audit events and notifications should be immutable from the user perspective and should not be soft-deleted through normal business flows.

## Audit Columns
Every mutable business table should include:
- created_at
- updated_at
- created_by_id where relevant
- deleted_at where soft-delete is allowed

## Tenant Isolation Fields
- company_id on all tables that store business data.
- properties and work items should also include property-level scoping in API queries even when company_id is already present.

## PostgreSQL Row-Level Security Readiness
- Keep company_id as a non-null column on every tenant-scoped table.
- Use a consistent tenant context value such as app.company_id derived from the authenticated session or JWT claim.
- Avoid storing tenant identity only in application-side filters; make it a first-class column for future RLS policies.
- Keep audit tables outside of ordinary tenant mutation paths if the goal is stricter compliance controls.
