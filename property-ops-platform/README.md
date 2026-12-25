# Property Ops Platform

## Overview
This repository contains the initial production-oriented foundation for the property operations MVP. It includes a Next.js web shell, a NestJS API shell, shared TypeScript configuration, RBAC and tenant foundations, audit scaffolding, file upload validation, and seed-ready data structure.

## Local Development

### Prerequisites
- Node.js 20+
- npm 10+
- PostgreSQL running locally (optional for the initial scaffold, but required for the database migration step)
- Redis optional for queue foundation later

### Install dependencies
```bash
npm install
```

### Run the API
```bash
npm run dev --workspace apps/api
```

### Run the web app
```bash
npm run dev --workspace apps/web
```

### Seed the demo data scaffold
```bash
npm run seed --workspace apps/api
```

## Notes
- Authentication is currently scaffolded with a login-ready shape and mock token flow.
- Tenant context is resolved from a company header and can be replaced with Auth0 claims later.
- The database foundation is available as SQL migration files and is intended for PostgreSQL.
