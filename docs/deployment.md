# Deployment Guide

## Environment
Use `.env.example` and set:
- `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`
- `JWT_SECRET`
- `S3_ENDPOINT`, `S3_BUCKET`, `S3_ACCESS_KEY`, `S3_SECRET_KEY`

## Local container deployment
```bash
docker compose up --build
```

## CI/CD
GitHub Actions pipeline runs backend tests and frontend build checks.

## Cloud Scalability
- Run backend/frontend as stateless containers behind load balancer
- Use managed PostgreSQL with read replicas
- Use managed object storage compatible with S3 API
