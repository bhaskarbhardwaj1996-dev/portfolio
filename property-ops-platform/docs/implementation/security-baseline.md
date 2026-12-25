# Minimum Production Security Baseline for MVP

## Authentication Model
- Use Auth0 for primary authentication and SSO support.
- Map Auth0 identities to internal app roles and company scopes.
- Enforce MFA for super admins, company admins, and any privileged operations roles.
- Require session expiration and refresh-token rotation.

## Password / Session / Token Policy
- Do not store raw passwords in the application database.
- Use Auth0-managed credentials and token issuance.
- Short-lived access tokens and longer-lived refresh tokens with rotation.
- Session inactivity timeout of 15 to 30 minutes for sensitive operational views.

## Role Enforcement
- Enforce access control in both the UI and the API.
- Apply deny-by-default authorization for all resources.
- Require explicit company scope checks for every request.
- Audit privileged actions such as role assignment, vendor approval, and cross-company reassignment.

## Tenant Isolation Strategy
- Every tenant-scoped table must include company_id.
- The API must attach company context from the authenticated user and validate it on every request.
- Cross-company access must be denied unless explicitly allowed by policy and recorded in audit logs.
- Keep tenant scope checks close to the persistence layer to reduce bypass risk.

## File Upload Restrictions
- Allow only image and document formats needed for operations evidence.
- Enforce file size limits such as 10 MB per file.
- Store files in S3-compatible storage with signed URLs and private access.
- Scan uploads for malware where practical and preserve metadata for audit.

## Audit Logging Rules
- Log all state changes on tickets, incidents, work orders, assignments, vendor approvals, and role changes.
- Record actor, timestamp, target, previous state, new state, reason, and source of action.
- Protect audit logs from casual modification by read-only access patterns and immutable storage where possible.

## Rate Limiting
- Apply rate limits to login, password reset, and high-volume public endpoints.
- Use per-user and per-IP limits for suspicious traffic patterns.
- Return standard 429 responses with clear retry guidance.

## Secrets Handling
- Store secrets in environment variables or a managed secret store.
- Never commit secrets to source control.
- Rotate tokens and access keys periodically.
- Restrict production credentials to deployment automation and approved service accounts.

## Environment Separation
- Maintain separate development, staging, and production environments.
- Use different Auth0 tenants or apps and separate database credentials per environment.
- Keep production configuration out of local development defaults.

## Backup Expectations
- Enable daily automated backups with point-in-time recovery support.
- Verify restore procedures at least quarterly.
- Include database and object-storage backup coverage in the operational runbook.

## Admin Action Protections
- Require MFA for admin actions.
- Limit the number of super-admin accounts.
- Require a second approval for company-level role changes or sensitive configuration changes.
- Alert on unusual admin activity.

## OWASP-Style Multi-Tenant Safeguards
- Prevent IDORs by validating company and property scope on every query.
- Prevent privilege escalation through service-layer checks and role mapping review.
- Use parameterized queries and ORM-safe persistence to avoid SQL injection.
- Add CSRF protections for state-changing cookie-based flows if used.
- Log and alert on repeated failed authentication attempts, suspicious export activity, and abnormal data access.
