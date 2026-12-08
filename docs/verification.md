# Verification • 8 December 2026

The manual authentication flow was checked against a local Next.js server and a MongoDB replica set seeded with demo accounts and titles.

| Check | Result |
|---|---|
| ESLint and production build with TypeScript | Passed |
| Updated Postman collection with Newman | 41 requests, 85 assertions, zero failures |
| Login and logout | Wrong password returned 401; valid login set an HTTP-only cookie; logout cleared it |
| Session protection | Guest requests returned 401 or redirected; a changed cookie signature returned 401 |
| Roles and ownership | Admin pages worked for admin; regular user admin operations returned 403; cross-account watchlist access returned 403 |
| Browser | Regular user login reached the watchlist; logout returned to the public homepage |
| Origin check | Cross-origin logout request returned 403 |

The full request output is in `docs/postman-results.txt`. Demo credentials are public test data; use separate accounts for a non-demo deployment.
