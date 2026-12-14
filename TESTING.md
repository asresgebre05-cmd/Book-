# Testing and release gates

## Automated checks
- `cd backend && npm install`
- `npx prisma validate`
- `npx prisma generate`
- `npm run typecheck`
- `npm test`

## Required integration scenarios
1. Registration/login with email and phone; invalid credentials; suspended account.
2. Provider onboarding, role refresh, branch/service/resource creation, and admin verification.
3. Availability across dates, time zones, overlapping working hours, buffers, and daylight-saving boundaries.
4. Concurrent booking requests for the same resource/time; exactly one may succeed.
5. Customer cancellation and provider status transition authorization.
6. Complaint ownership/moderation, review eligibility, notification privacy, audit trail.
7. Payment webhook signature verification, duplicate webhook idempotency, failed/late payment, refund/reconciliation (once provider adapter exists).
8. Web/mobile responsive and accessibility checks, API rate limits, validation, CORS, and error handling.

Do not deploy for real customers until tests run against a disposable PostgreSQL database and all applicable checks pass. This package has not been through external penetration, load, or end-to-end testing.
