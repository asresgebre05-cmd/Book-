# REST API v1

Base: `/api/v1`. JSON errors: `{ code, message, details? }`. Protected endpoints use `Authorization: Bearer <access-token>`.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/auth/register` | Public | Create customer account |
| POST | `/auth/login` | Public | Sign in |
| GET | `/auth/me` | Signed in | Current account |
| GET | `/categories` | Public | Active categories |
| GET | `/businesses` | Public | Search verified providers |
| GET | `/businesses/:id` | Public | Provider detail |
| POST | `/provider/businesses` | Signed in | Submit provider business |
| POST | `/provider/branches/:branchId/services` | Provider/Admin | Create service |
| GET | `/branches/:branchId/services/:serviceId/availability` | Public | Compute available slots |
| POST | `/bookings` | Customer | Create booking (idempotency key required) |
| GET | `/bookings` | Customer | Own bookings |
| POST | `/bookings/:id/cancel` | Owner | Cancel own booking |
| GET | `/provider/bookings` | Provider/Admin | Business bookings |
| PATCH | `/provider/bookings/:id/status` | Provider/Admin | Change booking status |
| GET/POST | `/admin/categories` | Admin | List/create categories |
| GET | `/health`, `/ready` | Public | Liveness/readiness |

OpenAPI/Swagger UI is not yet generated in this delivery; this table is the current hand-maintained API inventory. Add OpenAPI generation before production.
