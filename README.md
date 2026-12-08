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
Browser → Next.js proxy → Server Component / Route Handler / Server Action → shared service authorization and Zod validation → Prisma singleton → MongoDB. Login verifies bcrypt password hashes, then sets a signed, HTTP-only session cookie for seven days. Logout clears the cookie. The proxy verifies the signature and expiry; protected services re-read the current account role from the database. Authentication is implemented in this project without NextAuth. The catalog is read directly on the server; the original dataset is now seed-only in `prisma/catalog.ts`. The UI keeps the existing dark cinema design and local artwork. Movie and TV detail URLs use slugs; REST item URLs use MongoDB ObjectIds. Cast is embedded; genres have bidirectional ID arrays. The watchlist is tied to the authenticated user, with a unique compound index. Reviews use ratings 1–5, catalog ratings 0–10. Providers are illustrative; trailers link to YouTube. This is a discovery/catalog app, not a video hosting service.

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
All application API failures return `{ "error": "friendly message" }`. 500 is possible for unexpected server/database failures. Invalid request data gives 400.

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
| POST | `/api/auth/login` | Public | email, password; sets signed HTTP-only cookie | 200,400,401,403,500 |
| POST | `/api/auth/logout` | Signed in or guest | Clears session cookie | 200,403 |

Media input: slug, title, type (MOVIE/TV), synopsis, overview, releaseYear, durationOrSeasons, rating, posterUrl, backdropUrl, trailerUrl (YouTube watch URL), director, mood, providers (string array), cast (string array), genres (string array), featured/trending (booleans). Artwork paths must point to existing local assets; image upload is not implemented. See `docs/postman_collection.json` for sample payloads. Import it into Postman and run requests in order, using the cookie jar; login and logout use JSON POST requests. Use a fresh database for predictable test results.

## Server Actions
`watchlistActions.ts` toggles and changes status; `reviewActions.ts` adds/deletes reviews; `mediaActions.ts` creates/updates/deletes media; `contactActions.ts` persists messages. All call the same services as the REST API, return friendly feedback and revalidate the layout after mutations. Admin pages and watchlist pages independently check access before reading protected data.


================================================================
1. CATALOG APIs
================================================================

01. GET http://localhost:3000/api/media
    Access: Public
    Purpose: Retrieve paginated movies and TV shows.
    Expected success: 200 OK

02. GET http://localhost:3000/api/media/<mediaId>
    Access: Public
    Purpose: Retrieve one title using its database ID.
    Expected success: 200 OK

03. GET http://localhost:3000/api/genres
    Access: Public
    Purpose: Retrieve available genres.
    Expected success: 200 OK

04. POST http://localhost:3000/api/media
    Access: Admin
    Purpose: Create a movie or TV show.
    Input: Valid media JSON from the test collection.
    Expected success: 201 Created

05. PATCH http://localhost:3000/api/media/<mediaId>
    Access: Admin
    Purpose: Update an existing title.
    Input: Fields to update, using the collection's JSON body.
    Expected success: 200 OK

06. DELETE http://localhost:3000/api/media/<mediaId>
    Access: Admin
    Purpose: Delete a title.
    Use the temporary title created during the test, not a seeded title.

PUBLIC GET EXAMPLES — paste directly into your browser:

http://localhost:3000/api/media
http://localhost:3000/api/media?type=MOVIE
http://localhost:3000/api/media?type=TV
http://localhost:3000/api/media?q=interstellar
http://localhost:3000/api/media?q=Nolan
http://localhost:3000/api/media?genre=Sci-Fi
http://localhost:3000/api/media?page=2&limit=5
http://localhost:3000/api/media?type=MOVIE&genre=Sci-Fi&page=1&limit=5
http://localhost:3000/api/genres

VALIDATION / ERROR EXAMPLES:

http://localhost:3000/api/media?page=-1
Expected: 400 (invalid page)

http://localhost:3000/api/media?limit=500
Expected: 400 (limit exceeds maximum)

http://localhost:3000/api/media?type=INVALID
Expected: 400 (invalid type)

http://localhost:3000/api/media/bad
Expected: 400 (invalid ObjectId)

http://localhost:3000/api/media/000000000000000000000000
Expected: 404 if the ID does not exist.

================================================================
2. AUTHENTICATION AND ACCOUNT APIs
================================================================

07. POST http://localhost:3000/api/auth/register
    Access: Public
    Purpose: Register a new account.
    Input: Registration JSON from the collection.

08. POST http://localhost:3000/api/auth/login
    Purpose: Log in with an email and password.
    Input: JSON credentials from the collection.
    Result: A signed, HTTP-only session cookie.

09. GET http://localhost:3000/api/account
    Access: Authenticated user
    Purpose: Retrieve the current account information.
    Expected: 200 when authenticated; 401 when unauthenticated.

10. POST http://localhost:3000/api/auth/logout
    Purpose: Clear the session cookie.

11. GET http://localhost:3000/api/account
    Purpose: Check that the account is unavailable after logout.
    Expected: 401.

12. POST http://localhost:3000/api/auth/login
    Purpose: Check that a wrong password is rejected.
    Expected: 401 without a session cookie.

================================================================
3. WATCHLIST APIs
================================================================

13. GET http://localhost:3000/api/watchlist
    Access: Authenticated user
    Purpose: Retrieve the current user's watchlist.

14. POST http://localhost:3000/api/watchlist
    Access: Authenticated user
    Purpose: Toggle a title in the user's watchlist.
    Input: Media ID using the collection's JSON body.

15. GET http://localhost:3000/api/watchlist/<watchId>
    Access: Owner of the watchlist entry
    Purpose: Retrieve a specific watchlist entry.

16. PATCH http://localhost:3000/api/watchlist/<watchId>
    Access: Owner
    Purpose: Update the watching status.
    Input: Valid status from the collection.

17. DELETE http://localhost:3000/api/watchlist/<watchId>
    Access: Owner
    Purpose: Remove an entry from the watchlist.

Security demonstration:
- A logged-out user should receive 401 on protected operations.
- A second user must not be able to read, update or delete someone else's
  watchlist entry. Follow the collection for the expected error status.

================================================================
4. REVIEW APIs
================================================================

18. GET http://localhost:3000/api/reviews?mediaItemId=<mediaId>
    Access: Public
    Purpose: Retrieve reviews for a selected title.

19. POST http://localhost:3000/api/reviews
    Access: Authenticated user
    Purpose: Submit a review.
    Input: Review JSON from the collection.

20. DELETE http://localhost:3000/api/reviews/<reviewId>
    Purpose: Delete a review subject to authorization.
    Use the review ID obtained from the create response.

================================================================
5. CONTACT AND ADMIN APIs
================================================================

21. POST http://localhost:3000/api/contact
    Access: Public
    Purpose: Submit a contact message.
    Input: Contact form JSON from the collection.

22. GET http://localhost:3000/api/contact
    Access: Admin
    Purpose: Retrieve submitted contact messages.

23. GET http://localhost:3000/api/admin/stats
    Access: Admin
    Purpose: Retrieve administrative statistics.
    Expected: 200 for admin; 401 for guest; 403 for normal user.
