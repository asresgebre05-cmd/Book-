# Database

Prisma schema is in `backend/prisma/schema.prisma`. It includes users/roles/sessions, categories, businesses/members/branches, services, resources, working hours, bookings/history, reviews, complaints, notifications, and audit logs. Money is stored as integer minor units (ETB cents); timestamps are UTC instants.

## Important production hardening

Before production, add a PostgreSQL exclusion constraint for exclusive resources using `btree_gist` and a half-open `tstzrange(starts_at, ends_at, '[)')` over active `PENDING`/`CONFIRMED` bookings. Prisma schema cannot express this constraint directly; add it in a hand-written SQL migration and verify it against the target PostgreSQL version. The current service also performs a serializable transaction conflict check; do not rely on frontend availability.

Working-hour minute values are UTC-day wall-clock values in this initial implementation. Before multi-timezone operation, implement timezone-aware local date iteration (DST-safe) and branch-local schedule conversion.
