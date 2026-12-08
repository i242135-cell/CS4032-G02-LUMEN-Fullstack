# Group 02 • 14-minute demonstration
Record one MP4 at 720p or higher. The presenter column follows the team's assigned areas. Use the seeded demo database. Keep the connection string and AUTH_SECRET off screen.

| Time | Presenter | On screen and talking points |
|---|---|---|
| 0:00–1:00 | Basit, Kashan, Naveedullah | Introduce yourselves and your areas. Show the original LUMEN home screen. Explain that the catalog now comes from MongoDB and each account owns its watchlist. |
| 1:00–3:15 | Kashan | Register a fresh account. Show a duplicate-email error, a wrong password, then a successful login. Log out. Visit /dashboard while logged out and point to callbackUrl. Sign in as user@test.com and show the watchlist. |
| 3:15–4:45 | Basit and Kashan | Search for Arrival. Open its details, save it, refresh, open the watchlist and change its status. Open Saved entry details and copy the URL for the access test. Show the genre filter and trailer link. |
| 4:45–6:45 | Naveedullah | Sign in as the seeded admin. Open Add title. Use the example below. Save, edit the title, show the new value in the catalog, then delete the test movie. |
| 6:45–8:45 | Basit and Kashan | In a private window sign in as viewer@test.com. Open /admin to show the forbidden page. Paste the copied private entry URL to show the missing-entry page. In Postman use a fresh cookie jar and GET /api/watchlist to show the 401 response. |
| 8:45–10:05 | Basit | Open src/proxy.ts. Explain the matcher, guest redirect, callbackUrl, authenticated guest-page redirect and admin check. Open src/app/api/media/route.ts and trace GET to listMedia, query validation and database selection. |
| 10:05–11:25 | Kashan | Open src/app/api/auth/login/route.ts and src/lib/session.ts. Explain bcrypt verification, the signed HTTP-only cookie, and how ID and role reach server requests. Trace getWatchlistItem in src/lib/services.ts and show why another user's ID cannot grant access. |
| 11:25–13:00 | Naveedullah | Open prisma/schema.prisma. Show User → WatchlistItem and MediaItem ↔ Genre, then trace createMediaAction → saveMedia → requireUser(true) → database write → revalidation. |
| 13:00–14:00 | Naveedullah | Run npx prisma studio with the project's pinned Prisma 6. Show the demo User rows and hashed password column. Point to the demo role, then the seeded MediaItem and Genre records. |

## Admin form example
Use slug same-sky-demo, title Same Sky, type MOVIE, synopsis “Two friends document a changing city.”, overview “An observational drama.”, year 2025, duration 94 min, rating 7.5, poster /posters/arrival.webp, backdrop /backdrops/interstellar-water.webp, trailer https://www.youtube.com/watch?v=zSWdZVtXT7E, director Demo Director, mood Thoughtful, genre Drama. Cast and providers may be empty. Artwork and trailer are existing demo assets.
