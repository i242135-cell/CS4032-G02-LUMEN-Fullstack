# Demo checklist and acceptance tests
These are tests to execute, not reported passing results.

1. Run npm install, prisma generate, prisma db push, prisma db seed, npm run build. Confirm build exits 0.
2. Start app and inspect all 26 titles, filters, search, detail, cast and trailers. Confirm no missing images.
3. Open /watchlist and /admin logged out: login redirect with callback. Register a new account; duplicate email and invalid input must fail. Wrong password must fail; login and logout work.
4. As demo user, bookmark an unsaved title, refresh, change status, refresh, remove it. Review a title, refresh and delete own review. Submit contact form.
5. As admin, create a temporary title, edit title and genres, inspect detail, delete it. Check related reviews and watchlist entries are removed. Confirm admin reads contact messages and can moderate reviews.
6. Test guest API mutation → 401; normal user media create → 403; normal user /admin → 403 page; invalid body → 400; missing valid ObjectId → 404. As a second user, GET/PATCH/DELETE another user's watchlist ID → 403. Check no API output has passwordHash.
7. Prisma Studio: show hashed passwords, genres and media IDs on both sides, watchlist and reviews. Avoid exposing connection string or secrets in recording.
8. Video timing: intro 1 min; authentication 2 min; user/admin functionality 3 min; security 2 min; code walkthrough 4 min; database 1 min (13 minutes). Use MP4 720p+, all three members, verify public video sharing in incognito. Submit final repository and video links.
