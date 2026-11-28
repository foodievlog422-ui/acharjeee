# Abhijit Acharjee Tuition Centre — Website

Standalone Node.js website. **Zero npm dependencies** — only Node built-ins
(`http`, `fs`, `crypto`, `path`). Data is stored in a JSON file, uploads on disk.

## Run locally

```bash
node server.js
# open http://localhost:3000  (health: http://localhost:3000/health)
```

Environment:

- `PORT` — port to listen on (default `3000`, Render sets this automatically)
- `DATA_DIR` — where `data.json` and `uploads/` live (default `./data`).
  Point this at a persistent disk on Render if you attach one; without a disk,
  data resets when the free service restarts/redeploys.

## First steps after deploy

1. Open `/admin` — the first visit shows **Admin Setup**: create the admin
   username + password (there is no default password).
2. Students use `/login` — one form (mobile + password). A new mobile number
   creates the account automatically; an existing number logs in.
3. In **Admin → Payment Gateway**, paste Sir's UPI ID / QR and (later) his
   EXN Pay API key, then press **Save & Verify Karo**. The server tests the key
   against EXN Pay; if valid, the gateway turns **Active** automatically.
   Without a key, the site runs in free UPI mode. The API key is stored only
   on the server and is never shown on any page.

## Deploy on Render

This repo includes `render.yaml`:

- One free Node web service named **acharjeee** (Singapore)
- Start command: `node server.js`
- Health check: `/health`
- Subdomain will be `acharjeee.onrender.com` (if the name is free)

Steps: Render Dashboard → New → Blueprint (or Web Service) → connect this
repo → Create. Or, if replacing an existing service, point that service's
repo/start command at this code — the service name decides the
`*.onrender.com` subdomain.

## Structure

- `server.js` — the whole app (pages, auth, admin, payment verify)
- `public/style.css`, `public/app.js` — simple styling + hamburger menu
- `public/photos/` — local photo copies (not committed); the default seeded
  photos are hot-linked from the original Weebly site URLs, and this folder
  only holds photos the admin replaces/uploads from the dashboard
- `data/` — runtime data (`data.json`, `uploads/`) — created automatically,
  not committed
