# BookNow Ethiopia

Bilingual (Amharic/English) appointment-booking platform for Ethiopia. Monorepo: React/Vite web, Expo React Native app, Express/TypeScript API, PostgreSQL/Prisma.

> **Release status:** This is a development-ready project baseline, not a certified production release. Payment, SMS, email, maps, push notification providers, real credentials, hosting, Android signing, and full end-to-end acceptance testing require external accounts and configuration. Never advertise these integrations as live until verified with the provider.

## Repository layout

- `apps/web` — responsive React web application
- `apps/mobile` — Expo Android/iOS application source
- `backend` — REST API and Prisma schema/migrations
- `docs` — architecture, API, security, deployment and integration notes
- `docker-compose.yml` — local PostgreSQL + API

## Local start (Node.js 22+, Docker Desktop)

1. Copy `.env.example` to `.env` and also to `backend/.env` for local Prisma commands (copy the file; do not commit it). Set unique random values for `POSTGRES_PASSWORD`, `JWT_ACCESS_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` (at least 16 characters).
2. Run `docker compose up --build -d`. The API container applies the Prisma schema on startup for this initial baseline.
3. In a terminal run `cd backend && npm install && npx prisma generate && npx prisma db push && npm run db:seed`.
4. Start web: `cd apps/web && npm install && npm run dev`.
5. Open `http://localhost:5173`. API health: `http://localhost:4000/health`.

The web app uses `VITE_API_BASE_URL` (default: `http://localhost:4000/api/v1`). For hosted web builds, set it to your deployed API base URL.

## Security essentials

- Never commit `.env`, access tokens, payment keys, private customer data, or production database URLs.
- Use HTTPS, a strong unique JWT secret, managed PostgreSQL backups, and provider-issued credentials in the hosting platform's secret manager.
- Create the first admin only through the environment-configured seed; change credentials and remove seed access after provisioning.
- Review `docs/SECURITY.md` and `docs/DEPLOYMENT.md` before production.

## Development scripts

Root scripts use pnpm workspaces. Backend can also be run independently with `cd backend && npm install`, then `npm run dev`, `npm run typecheck`, and `npm test`.
