# Local verification • 4 December 2026

The tests ran against the production Next.js server, Prisma 6.19 and a real local MongoDB 6.0.20 single-node replica set. The database was initialized using Prisma db push and db seed. Six model collections were created and 26 titles were seeded. The test run used demo accounts only.

| Check | Observed result |
|---|---|
| Dependency installation, Prisma generation and schema validation | Passed |
| ESLint and production build with TypeScript checking | Passed |
| Postman collection executed with Newman | 47 requests, 97 assertions, zero failures |
| Authorization | Guest requests returned 401, regular user admin operations returned 403, cross-account watchlist reads, updates and deletes returned 403 |
| Catalog API | Public listing, query parameters, invalid ID, missing title and administrator create, edit and delete exercised |
| Chromium | Homepage, login callback, wrong password, user watchlist, owned entry details, forbidden admin page, logout, admin dashboard and create/edit/delete forms passed |
| Prisma Studio | Opened the User collection with the pinned Prisma CLI and verified that the seeded admin row was visible. A database check confirmed bcrypt hash prefixes on every user |

Screenshots from the running app and Studio are in screenshots/. The Docker Compose launcher targets local student machines. Docker was unavailable in the test environment, so the replica set was started directly. No hosted deployment or portal submission was verified.
