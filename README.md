**Live Demo:** https://profile-cards-ctsu.onrender.com

# Profile Studio — User Profile Card Generator

**Live app:** Add your actual Render URL here after deployment.

Workora Full Stack Development Task 2. A form-based Node.js/Express application that creates a unique, server-rendered public profile card. The browser provides a live preview; the server validates and normalizes the form, saves it to SQLite, and returns the shareable address.


![Application screenshot](screenshot.png)

## Features
- Name, bio, skills and GitHub/LinkedIn/website links.
- Live initials avatar, color, skills and bio preview.
- Server-side field errors, trimming and case-insensitive skill deduplication.
- SQLite database with parameterized inserts, unique slugs and newest-first list.
- Server-rendered HTML cards with HTML escaping and safe HTTP(S) links.
- Copyable public card links, recent cards and responsive layout.

## Run locally
Requires Node.js 22.13 or later and npm.

```bash
npm install
npm start
```
Open http://localhost:3000. In a second terminal run `npm run check` (the supplied Workora API checker). The checker creates public test profiles; do not use private information.

## API
| Method | Route | Response |
| --- | --- | --- |
| GET | `/api/profiles` | 200, newest 12 profiles as JSON |
| POST | `/api/profiles` | 201, saved profile + relative URL; 400, field errors |
| GET | `/p/:slug` | 200, server-rendered HTML card; 404 if missing |

Example POST body:
```json
{"name":"Ananya Rao","bio":"Web developer","skills":"JavaScript, SQL, javascript","links":{"github":"https://github.com/example"}}
```
Names: 2–60 characters; bio: up to 280; at most 8 unique skills of 24 characters each. GitHub and LinkedIn require HTTPS and their own domains. Websites accept HTTP or HTTPS. All fields except name are optional.

## Project structure
- `server.js` — Express routes, validation, HTML rendering
- `store.js` — SQLite persistence
- `public/` — HTML, CSS, asynchronous browser JavaScript
- `check-api.mjs` — unchanged Workora API checker
- `render.yaml` — deployment configuration

## Deploy on Render
Create a public GitHub repository, push this folder, then create a Render Node Web Service. Build: `npm install`; start: `npm start`; Node 22.13+; health path `/api/profiles`. Add the actual live URL at the top of this README after deployment. Test with `node check-api.mjs https://YOUR-SERVICE.onrender.com`.

SQLite data is stored in `data/profiles.sqlite` (ignored by Git). The free Render filesystem is ephemeral: cards may disappear on restart or redeployment. For durable online data use a persistent disk or hosted database. Published profiles are public; never add information that should remain private. This demo has no account or deletion feature.
