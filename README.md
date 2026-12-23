# St. Mary's School, Bhadohi – website

Static site on Netlify, with room for serverless functions. Every push to `main` deploys automatically.

## Folders
- `public/` – the website (`index.html`, `data.js`, `images/`). This is what visitors see.
- `netlify/functions/` – server-side code (JavaScript/TypeScript). `ping.mjs` is a sample at `/api/ping`.
- `netlify.toml` – tells Netlify where the site and functions are, plus cache and security headers.

## Everyday edits
- **Achievements, news, events, chatbot answers:** edit the lists (`ACH`, `NEWS`, `EVENTS`, `KB`) in the script at the bottom of `public/index.html`.
- **Gallery and faculty:** edit `public/data.js`; put photos in `public/images/` (use WebP, about 720px wide).
- **Admission enquiries:** the form uses Netlify Forms. Read them in Netlify under Forms; set the alert email in Site configuration → Forms.

## Deploy
1. Netlify → Add new site → Import an existing project → GitHub → pick this repo.
2. Build command: empty. Publish directory: `public` (already set in `netlify.toml`).
3. Commit and push to update the live site.

## Run locally (optional)
`npx netlify dev` serves the site and functions at http://localhost:8888.

## Notes
- Verify the phone number (86099 71888) and the names in the Achievements list before sharing widely.
