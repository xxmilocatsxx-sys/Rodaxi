# RODAXI

An independent Roblox-inspired virtual-world platform. RODAXI is not affiliated with Roblox.

## Platform foundation
- Responsive discovery homepage with search and category filters.
- Account registration, sign-in, and session support through the existing Cloudflare Worker API.
- Player profiles, friends, communities, catalog, avatar customization, and achievements.
- First playable Three.js 3D experience: Starfall Islands, with keyboard and touch movement.
- Cloudflare Workers and D1 persistence. Existing database and user/session data must be preserved.

## Main files
- `index.html`, `style.css`, `app.js` — homepage.
- `auth.js` — account client.
- `api/worker.js` — API Worker.
- `play.html`, `play.css`, `play.js` — 3D world.
- `wrangler.jsonc` — API Worker and D1 binding.
- `wrangler-site.jsonc` — static site Worker assets.

## Project status
RODAXI is a platform prototype. Real multiplayer, creator publishing, moderation, reporting, and production-grade account security require additional implementation and testing before public launch.

## Deployment
Deploy the site and API using their existing Cloudflare projects/configurations. Do not replace or reset the existing D1 database, users, or sessions.
