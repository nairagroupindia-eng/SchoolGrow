# Architecture Overview

## Clean Architecture Layers
- **Presentation**: Next.js dashboards and NestJS controllers
- **Application**: Services use role/tenant context for business use-cases
- **Domain**: ERP/CRM/HRMS/LMS entities and tenant boundaries
- **Infrastructure**: PostgreSQL, S3 object storage, JWT auth, Docker runtime

## Multi-Tenant Strategy
- Shared DB with strict `tenant_id` on tenant-owned tables
- Tenant ID resolved from JWT + `x-tenant-id` header fallback
- RBAC enforced by role claims and permissions mapping

## Modules
Platform Core, SIS, Admissions CRM, Academic, Attendance, Exams, LMS, Finance, HRMS, Operations, Communication.
