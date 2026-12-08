# LUMEN — Movie & TV Discovery
CS4032 Web Programming | Semester Project | Group 02 | Topic 34

| Member | Roll number | Assigned project and viva responsibility |
|---|---|---|
| Kashan Ali | 24i-2135 | Credentials, registration, sessions, watchlists, reviews and ownership |
| Basit Hafeez | 24i-2129 | Homepage, navigation, catalog, search, proxy and Postman demonstration |
| Pirzada Naveedullah Shah | 24i-2040 | Prisma models and seed, details and trailers, admin forms and catalog CRUD |

## Local demo launcher

From the extracted project folder with Node.js 22+, npm and Docker Desktop or Docker Compose installed, run `node scripts/demo.mjs`. It creates a local secret, starts and initializes the replica set, installs locked dependencies, applies the schema, seeds the demo accounts and starts Next.js. Open http://localhost:3000. The manual sequence below also supports Atlas.

## Setup (Node.js 22, npm, MongoDB replica set)
MongoDB is explicitly required by the stack in the brief, despite an earlier reference to PostgreSQL. Prisma 6 is pinned because it supports MongoDB and the schema-based datasource URL and seed configuration. MongoDB transactions require a replica set, including for nested relation writes. Use a MongoDB Atlas connection string or the local Docker setup below (development only).

```bash
npm install
cp .env.example .env
# Generate a secret and paste it into AUTH_SECRET in .env:
openssl rand -base64 32
# If using local MongoDB with Docker:
docker compose up -d
# After MongoDB starts, initialize once:
docker compose exec mongo mongosh --eval 'rs.initiate({_id:"rs0",members:[{_id:0,host:"localhost:27017"}]})'
# Or use Atlas and set DATABASE_URL to its replica-set connection URL.
npx prisma generate
npx prisma db push
npx prisma db seed
npm run dev
```

Visit http://localhost:3000. On Windows PowerShell use `Copy-Item .env.example .env` instead of `cp` if needed. For local production testing run `npm run build` then `npm start`. For database inspection use `npx prisma studio`. The migrations directory holds a baseline snapshot because Prisma Migrate does not support MongoDB; `db push` applies the schema/indexes instead. Never commit `.env`. Demo passwords are public test credentials; do not seed these accounts into a public production database without changing them.

| Role | Email | Password |
|---|---|---|
| ADMIN | admin@test.com | Admin@123 |
| USER | user@test.com | User@123 |
| USER (second owner) | viewer@test.com | Viewer@123 |

## Architecture
Browser → Next.js proxy → Server Component / Route Handler / Server Action → shared service authorization and Zod validation → Prisma singleton → MongoDB. Auth.js credentials verifies bcrypt hashes, JWT sessions store ID and role, and protected services re-read the current account role from the database. The catalog is read directly on the server; the original dataset is now seed-only in `prisma/catalog.ts`. The UI keeps the existing dark cinema design and local artwork. Movie and TV detail URLs use slugs; REST item URLs use MongoDB ObjectIds. Cast is embedded; genres have bidirectional ID arrays. The watchlist is tied to the authenticated user, with a unique compound index. Reviews use ratings 1–5, catalog ratings 0–10. Providers are illustrative; trailers link to YouTube. This is a discovery/catalog app, not a video hosting service.

![Entity relationship diagram](docs/erd.png)

## UI routes
| Path | Method | Authentication / role | Input / result |
|---|---|---|---|
| `/` | GET | Public | Discovery homepage |
| `/movies`, `/tv` | GET | Public | Filterable catalog |
| `/movies/[id]`, `/tv/[id]` | GET | Public | Slug, detail or 404 |
| `/about`, `/contact` | GET | Public | Information / contact form |
| `/login`, `/register` | GET | Guest | Login / account form, redirects authenticated users |
| `/watchlist` | GET | USER or ADMIN | Own saved titles and status |
| `/dashboard/watchlist/[id]` | GET | Entry owner | Saved title and status. Other accounts receive the missing-entry page. |
| `/dashboard` | GET | USER or ADMIN | Role-specific redirect |
| `/admin` | GET | ADMIN | Metrics, catalog, reviews, messages |
| `/admin/media/new` | GET | ADMIN | Create form |
| `/admin/media/[id]/edit` | GET | ADMIN | ObjectId, edit form or 404 |
| `/403` | GET | Public | Forbidden explanation |

## REST endpoints
All application API failures return `{ "error": "friendly message" }`. 500 is possible for unexpected server/database failures. Invalid request data gives 400. Auth.js protocol routes use its own response format.

| Method | Path | Auth / role | Body or query | Codes |
|---|---|---|---|---|
| GET | `/api/genres` | Public | None → sorted genre IDs and names | 200,500 |
| GET | `/api/account` | Signed in | None → own ID, name, role | 200,401,500 |
| GET | `/api/admin/stats` | ADMIN | None → title and account counts | 200,401,403,500 |
| POST | `/api/auth/register` | Public | name, email, password | 201,400,500 |
| GET | `/api/media` | Public | q,type,genre,page,limit | 200,400,500 |
| POST | `/api/media` | ADMIN | Media input below | 201,400,401,403,500 |
| GET | `/api/media/[id]` | Public | ObjectId | 200,400,404,500 |
| PATCH | `/api/media/[id]` | ADMIN | Partial media input | 200,400,401,403,404,500 |
| DELETE | `/api/media/[id]` | ADMIN | ObjectId | 200,400,401,403,404,500 |
| GET | `/api/watchlist` | USER/ADMIN | None | 200,401,500 |
| POST | `/api/watchlist` | USER/ADMIN | mediaItemId (ID or slug), toggles | 200,400,401,404,500 |
| GET | `/api/watchlist/[id]` | Owner | Watchlist ObjectId | 200,400,401,403,404,500 |
| PATCH | `/api/watchlist/[id]` | Owner | status: PLAN_TO_WATCH or WATCHED | 200,400,401,403,404,500 |
| DELETE | `/api/watchlist/[id]` | Owner | Watchlist ObjectId | 200,400,401,403,404,500 |
| GET | `/api/reviews` | Public | mediaItemId | 200,400,404,500 |
| POST | `/api/reviews` | USER/ADMIN | mediaItemId,rating,comment | 201,400,401,404,500 |
| DELETE | `/api/reviews/[id]` | Owner or ADMIN | Review ObjectId | 200,400,401,403,404,500 |
| POST | `/api/contact` | Public | name,email,subject,message | 201,400,500 |
| GET | `/api/contact` | ADMIN | None | 200,401,403,500 |
| GET/POST | `/api/auth/[...nextauth]` | Auth.js protocol | CSRF, credentials callback, session, signout | Auth.js-managed |

Media input: slug, title, type (MOVIE/TV), synopsis, overview, releaseYear, durationOrSeasons, rating, posterUrl, backdropUrl, trailerUrl (YouTube watch URL), director, mood, providers (string array), cast (string array), genres (string array), featured/trending (booleans). Artwork paths must point to existing local assets; image upload is not implemented. See `docs/postman_collection.json` for sample payloads. Import it into Postman and run requests in order, using the cookie jar; login flows obtain a CSRF token first. Use a fresh database for predictable test results.

## Server Actions
`watchlistActions.ts` toggles and changes status; `reviewActions.ts` adds/deletes reviews; `mediaActions.ts` creates/updates/deletes media; `contactActions.ts` persists messages. All call the same services as the REST API, return friendly feedback and revalidate the layout after mutations. Admin pages and watchlist pages independently check access before reading protected data.

## Demo and submission
- Original A3 repository: https://github.com/i242135-cell/CS4032-A3-LUMEN (not verified as containing this semester upgrade).
- Original frontend deployment: https://lumenbnk.vercel.app/ (not a deployment of this upgrade).
- Full-stack semester repository: https://github.com/i242135-cell/CS4032-G02-LUMEN-Fullstack
- The full-stack semester upgrade does not yet have a published deployment URL.
- For a hosted deployment, set `DATABASE_URL` to a MongoDB Atlas connection string, `AUTH_SECRET` to a random secret, and `AUTH_URL` to the deployed origin. Run `node --env-file=.env.production.local --import tsx prisma/seed-catalog.ts` locally to populate titles without the public demo accounts. Keep `.env.production.local` out of Git.
- [Recorded browser walkthrough](docs/browser-walkthrough.mp4) and [three-member recording script](docs/demo-script.md). The short silent walkthrough is rehearsal footage. The assessed group recording requires all three presenters.
- Record 12–15 minutes, all three members speaking; follow `docs/demo-checklist.md`.
- Exclude `.env`, `node_modules`, `.next`. The dependency lock includes the full-stack dependencies.

## AI disclosure and verification
ChatGPT assisted with extending the existing Assignment 3 source, schema design, authentication, route handlers, forms, documentation and static checks. No prebuilt starter was used. The contribution table above is a proposed division, not a claim that members independently wrote generated code. Each member must review and explain their section.

Verification results are in `docs/verification.md`.
