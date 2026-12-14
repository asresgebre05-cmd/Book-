# Deployment guide

## Architecture
Deploy three independently managed components: PostgreSQL, the Node API (`backend`), and static web (`apps/web`). The Expo app is built separately using EAS/Android tooling. A GitHub repository alone does not host a running API or database.

## Required secrets
Set `DATABASE_URL`, `JWT_ACCESS_SECRET` (32+ random characters), `WEB_ORIGIN`, and provider secrets only in the hosting provider's secret manager. Never put secrets in GitHub source, public issues, screenshots, or chat messages.

## Database
Use a managed PostgreSQL service with TLS, automated daily backups, point-in-time recovery if available, restricted network access, and a tested restore procedure. This baseline does not yet include a reviewed SQL migration history. For disposable development/staging only, apply the schema with `npx prisma db push`. Before production, generate and review an initial SQL migration, test it on a copy of the database, and use `npx prisma migrate deploy`; do not use `migrate dev` or `db push` against production.

## API
Build from `backend/Dockerfile`, expose port 4000, set the secrets above, and use `/health` for liveness and `/ready` for database readiness. The current Dockerfile runs `prisma db push` as an initial staging bootstrap; do not use that bootstrap pattern for a production database until a reviewed migration workflow replaces it. Configure HTTPS and restrictive CORS (`WEB_ORIGIN` must be the exact web origin).

## Web
Build `apps/web` with `npm run build`. Set `VITE_API_BASE_URL` at build time to `https://YOUR_API_HOST/api/v1`. Publish the generated `dist` directory on a static hosting service. Configure SPA fallback to `index.html`.

## Android
Build the Expo app with a configured EAS project and Android signing credentials. Set the API URL in the app's environment/config before building. Test on physical Android devices and do not publish an APK until authentication, booking, offline/network failure, and privacy flows pass.

## Launch checklist
- [ ] Real provider sandbox/live credentials reviewed and stored as secrets
- [ ] Admin account created securely; default credentials removed
- [ ] Reviewed SQL migrations, backup, and restore tested
- [ ] HTTPS, CORS, rate limits, logging, alerts, and error monitoring configured
- [ ] Privacy policy, terms, support contact, refund/cancellation policy approved
- [ ] E2E, security, accessibility, and load tests passed
- [ ] Chapa/Telebirr webhook signatures, idempotency, and reconciliation tested before payments
