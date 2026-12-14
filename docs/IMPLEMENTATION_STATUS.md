# Implementation status and release gates

## Included in this source package
- Monorepo structure for web, Expo mobile, Express API, Prisma/PostgreSQL, and documentation.
- Customer registration/login and role-based API middleware.
- Verified provider discovery, provider business onboarding, service/resource/schedule setup endpoints, availability lookup, booking creation with idempotency and overlap checks, booking cancellation, provider booking status updates.
- Admin business verification and complaint moderation endpoints, customer complaints, completed-booking reviews, notifications read/list endpoints, and audit records for moderation actions.
- Amharic/English web landing UI and mobile starter UI.
- Docker Compose, backend container, and CI workflow.

## Not yet complete or independently verified
- Full customer web/mobile booking UI and complete provider/admin dashboards.
- Complete Amharic translation coverage and localization QA.
- Correct daylight-saving/time-zone edge-case QA and Ethiopian-calendar UI.
- Payment gateway live adapters/webhooks for Chapa and Telebirr; these require merchant accounts, official credentials, and sandbox/live approval.
- SMS, email, maps, and push providers; these require provider accounts, sender/domain setup, and credentials.
- File uploads, identity/business document storage, antivirus scanning, and retention policies.
- Refresh-token/session lifecycle, password reset, OTP/MFA, account recovery, and production-grade admin provisioning workflow.
- Automated integration/e2e tests against PostgreSQL, load testing, penetration testing, accessibility testing, and production monitoring.
- Android release signing, Play Console submission, and a tested APK/AAB.
- Hosted production database, API, web domain, TLS, backups, restore drill, and incident response.

A feature is not production-ready merely because an endpoint or UI placeholder exists. Complete each release gate in `docs/TESTING.md` and `docs/DEPLOYMENT.md` before serving real users or accepting payments.
