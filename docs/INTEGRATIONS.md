# External integrations

Integration adapters must be implemented against current official provider documentation and tested in sandbox before enabling live traffic.

- **Chapa:** merchant account, test/live secret keys, backend-only payment initialization and verification, signed webhook verification, idempotency, reconciliation, refund handling.
- **Telebirr:** merchant onboarding, official API credentials, callback allow-list, backend verification, transaction reconciliation. Do not trust client-side payment success.
- **SMS/OTP:** Ethiopian SMS aggregator account, approved sender ID, delivery status callbacks, retry and rate limiting. OTPs must expire and be single-use.
- **Email:** verified sending domain, SPF/DKIM/DMARC, templates, bounce handling.
- **Maps:** provider key with domain/app restrictions; avoid exposing unrestricted server keys.
- **Push:** Android application identity, FCM credentials, token lifecycle, opt-in and notification preferences.

No real provider key is included. These services are not active in this repository until configured and verified.
