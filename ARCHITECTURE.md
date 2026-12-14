# Architecture

BookNow is a modular monolith. `apps/web` and `apps/mobile` are clients; both call `backend` over JSON REST at `/api/v1`. PostgreSQL is accessed only by the backend through Prisma.

```mermaid
flowchart LR
 W[React Web] -->|HTTPS JSON /api/v1| A[Express API]
 M[React Native Android] -->|HTTPS JSON /api/v1| A
 A --> P[(PostgreSQL via Prisma)]
 A -. optional adapters .-> X[Payments / SMS / Email / Maps]
```

Core booking writes run in a serializable transaction, check active reservations and record an idempotency key. A production deployment should add the PostgreSQL exclusion constraint migration described in `DATABASE.md` and test it under concurrent load before accepting real customers.
