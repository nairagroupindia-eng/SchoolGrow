# SchoolGrow - Multi-Tenant School ERP SaaS

SchoolGrow is a modular SaaS platform for school operations covering ERP, CRM, HRMS, and LMS domains.

## Stack
- Frontend: Next.js + React + TypeScript + Tailwind + shadcn/ui-inspired components
- Backend: NestJS + REST + JWT/RBAC
- Database: PostgreSQL (tenant-aware schema)
- Storage: S3-compatible object storage
- DevOps: Docker + GitHub Actions CI

## Monorepo Structure
- `apps/backend`: NestJS API
- `apps/frontend`: Next.js dashboard application
- `db`: SQL schema and seed data
- `docs`: Architecture and deployment guides
- `docker`: Container definitions

## Quick Start
1. Copy env templates
2. Run with Docker Compose:
   ```bash
   docker compose up --build
   ```
3. Backend: `http://localhost:4000/api/v1`
4. Frontend: `http://localhost:3000`

For full setup, read `docs/deployment.md`.
