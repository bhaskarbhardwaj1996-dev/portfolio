# Stack Decision Guide

This document is not a final stack declaration. It captures the decision criteria, constraints, and shortlisted options for the initial build.

## Decision Criteria
- Fast delivery for a small team
- Low operational overhead for hosting and maintenance
- Good support for workflow, auth, file handling, and reporting
- Easy enough for non-technical users to work with
- Clear path to extend the platform later

## Constraints
- Keep the initial build lean and maintainable
- Avoid over-engineering early
- Prefer proven tools over experimental ones
- Minimize dependency on specialist infrastructure
- Ensure the system can be used comfortably by client-facing operations teams

## Shortlisted Options
### Application Layer
- Option A: Full-stack web app with a conventional backend and web frontend
- Option B: Lightweight app with a simple backend and a modern frontend framework

### Data and Storage
- Option A: Relational database for core transactional workflows
- Option B: Relational database plus simple object storage for attachments and documents

### Auth and Access
- Option A: Standard email/password and role-based access control
- Option B: SSO-ready architecture with role-based access control as the first step

### Deployment and Operations
- Option A: Managed cloud hosting with simple deployment pipelines
- Option B: Container-based deployment with moderate operational complexity

## Initial Direction
The preferred direction is a pragmatic, conventional stack that prioritizes shipping a reliable MVP quickly while keeping the architecture flexible for future growth.
