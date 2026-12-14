# Security notes

Implemented: Argon2id password hashing; signed short-lived JWT access token; role middleware; Zod server validation; Helmet; configured CORS allowlist; JSON body limit; rate limiting; Prisma parameterized access; no client-side database credentials; environment-only JWT/database secrets.

Not yet production complete: refresh-token rotation/revocation, password reset and contact verification, CSRF strategy if cookies are introduced, audit coverage on every privileged mutation, security headers/CSP review, dependency audit output, formal threat model, and automated IDOR/race penetration tests. Use HTTPS and a managed secret store. Do not use the seeded admin account in production.
