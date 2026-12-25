# Non-Functional Requirements

These requirements define the production expectations for the MVP and the first production rollout. They are intended to keep the platform dependable, auditable, and usable for real operations teams.

## 1. Response Time

- Standard page loads should complete in under 2 seconds for authenticated users on normal broadband connections.
- Typical CRUD actions through the API should complete in under 2 seconds.
- Search and dashboard queries should complete in under 5 seconds for standard datasets.
- Long-running reports or exports may run asynchronously.

## 2. Availability

- Target availability should be 99.5 percent monthly for the core application and API.
- Planned maintenance should be communicated in advance and kept outside peak working hours.
- Critical workflows such as ticket logging, work assignment, and escalation alerts must remain available even if non-essential reporting is degraded.

## 3. Auditability

- Every material action on a work item must be stored with user, timestamp, previous state, new state, and optional reason.
- Audit trails must be immutable from the user’s perspective.
- The system should allow export of an item’s full history for compliance review.

## 4. Tenant and Company Data Isolation

- Data must be isolated by company and portfolio level.
- Users should only see records they are permitted to access.
- Cross-company access must be explicitly granted and auditable.
- Internal and external users should be separated by role and data access policies.

## 5. Notifications Reliability

- Notifications should be delivered through a durable queue rather than direct synchronous sends.
- Failed notifications should be retried automatically.
- Critical notifications such as safety incidents and SLA breaches should be delivered by more than one channel where possible.
- Delivery status should be visible in the system for operational support.

## 6. File Attachment Handling

- Users should be able to upload photos and documents for work items and incidents.
- Attachments should be stored in a durable object store with versioning where practical.
- File size limits should be reasonable for mobile use, for example 10 MB per file for photos and documents.
- The system should reject unsupported file types and preserve the original upload metadata.

## 7. Mobile Usability

- The platform should be usable on tablets and phones through a responsive web experience.
- Core actions such as logging a complaint, updating work status, and uploading proof must work well on mobile.
- The interface should minimize typing and favor structured forms and simple buttons.

## 8. Offline-Lite Behavior for Site Staff

- Site staff should be able to open and fill simple forms while connected to the network and queue updates when offline.
- Offline mode should support basic status updates, photo capture, and completion proof submission.
- The system should sync once connectivity is restored and clearly show pending uploads.

## 9. Security Baseline

- All traffic must use HTTPS.
- Sensitive data must be encrypted at rest and in transit.
- Authentication must support role-based access and multi-factor authentication for administrators and privileged users.
- Passwords and tokens must be stored and handled securely.
- Session expiration and device-level access controls should be supported.

## 10. Backups

- The production database should be backed up daily with point-in-time recovery where supported.
- Critical files and attachments should be backed up and retained according to a documented retention policy.
- Backup restoration tests should be performed periodically.

## 11. Monitoring

- The platform should expose health checks for the application, database, queue workers, and file storage integration.
- Monitoring should track error rates, failed jobs, response times, and SLA breaches.
- System alerts should be configured for critical service failures and unusual spikes in ticket volume.

## 12. Logging

- Structured logs should be used across the application and background jobs.
- Logs should include correlation identifiers for end-to-end tracing.
- Logs should be retained long enough for incident review and support debugging.

## 13. Supportability

- The system should provide clear error messages to users and support-friendly diagnostics to administrators.
- Support teams should be able to see recent activity, failed job details, and the current status of a work item without needing database access.
- Documentation for standard operational procedures should be maintained alongside the platform.
