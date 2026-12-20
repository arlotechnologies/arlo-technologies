# Production service checks

This project does not include a form inbox/admin UI, transactional notification delivery, or an email campaign sender. Valid public form submissions are persisted to Neon PostgreSQL. Do not promise email delivery or a response SLA until an approved operator workflow exists. Role keys belong only on the deployment server; never expose them in the browser or add them to the repository.

## Public forms

- Apply the SQL in [neon/migrations](../neon/migrations/) with the database owner. Provision the login named in the migration without admin privileges and grant it only the listed permissions.
- Set the server-only `DATABASE_URL` to the Neon pooled URL for the restricted forms login. On MilesWeb, load it from the private runtime environment file.
- Set a stable, randomly generated, server-only `RATE_LIMIT_SALT`. Rotating it resets IP hash keys used for throttling.
- Use a separate staging project and a staging mailbox before a human authorizes a genuine test inquiry. Verify the row is persisted, failure states are honest, and mailbox ownership is confirmed if notification delivery is added later.
- The incoming proxy must set a trustworthy client IP and the app's external request origin must be preserved. Check both root/www domain behavior in staging; use the canonical hostname for form submissions.
- Newsletter footer URL: `GET /api/newsletter/unsubscribe?token=<token>` opens confirmation. For standards-based one-click mail, configure the mail sender with the tokenized URL and one-click opt-out headers; sender setup is separate. Test using a staging subscriber only.

## Account access

- Public account access disables itself unless `NEXT_PUBLIC_ARLO_API_URL` and its matching `NEXT_PUBLIC_ARLO_CLIENT_ID` are set before building. The provider URL must use HTTPS. Do not configure a URL that redirects to the marketing website; the previous hostname did that during verification.
- If available, set `NEXT_PUBLIC_ARLO_PASSWORD_RESET_URL` to the HTTPS reset page; otherwise the site shows the account-help link.
- Verify real provider availability, the production and staging callback allowlists, email OTP and MFA, account refresh, sign-out, and reset in staging with approved test credentials before enabling these settings in production. No admin screen or permissions should be inferred from the account role badge.
