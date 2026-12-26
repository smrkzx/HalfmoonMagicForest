# Halfmoon Magic Forest — working notes

Venue-rental website for Halfmoon Magic Forest and Harmony Beach Club, Koh Phangan.
Live at https://halfmoonmagicforest.app. This repository is the whole project; pushing to `main` publishes the site (GitHub Pages).

These notes exist so work can continue from another computer. Nothing secret belongs in this file or this repository: it is public.

## What is where

- `index.html`, `site.css`, `site.js`, `rays.js` — the one-page site. `staff.js` is the staff panel, loaded on demand (`/#staff`, `/staff`, footer link).
- `lang/*.json` — 13 languages. English and Thai are written inline in `index.html` (`<span class="t-en" data-i="N">` + `<span class="t-th">`); `html[N]` in each language file translates span `N`. Short interface texts use `data-book="key"`: English and Thai in `BOOK_TEXT` in `site.js`, other languages in `misc.book` of each language file.
- `sw.js` — offline copy of the site.
- `worker/` — the booking backend: a Cloudflare Worker (`worker/src/index.js`) with a D1 database, served at `api.halfmoonmagicforest.app`. `worker/schema*.sql` are the database steps, in order.
- `privacy.html` — keep it in step with what the form collects.

## Rules for every change

- **Version bump on every publish:** the same number in `CACHE` in `sw.js` (`venue-deck-vN`), in `?v=N` on `site.css`, `site.js` and `rays.js` in `index.html`, and in `staff.js?v=N` inside `openStaff` in `site.js`. Read the current number from `sw.js`. Without it, visitors get a new page with an old script.
- A replaced image needs a new file name, or browsers keep the old copy.
- The site promotes the **venue**, not the festival. Say "Magic Forest", never "jungle".
- Do not invent facts: no made-up bookings, quotes, capacities or prices.
- Every text shown to visitors needs all 15 languages. New translations have not been checked by native speakers.
- Keep it easy for older and non-technical visitors: large buttons, plain words, one step at a time.
- Photos show whole, with no cropping and no blurred bands; only the equal-size tile grids trim edges.
- Components the owner pastes from React Bits are rebuilt in plain JavaScript; the site has no React.
- The separate staff website (`thep-prakad`) is not part of this project and must not be changed from here.
- Commit messages say what changed for a visitor, in plain words.

## Backend

- Deploy: in `worker/`, `npm install` once, then `npx wrangler deploy`. This needs `npx wrangler login` with the owner's Cloudflare account on that computer.
- Database change: add a new `worker/schema-00N-*.sql`, run it with `npx wrangler d1 execute halfmoon-bookings --remote --file <file>`, then deploy the Worker, then push the site.
- The staff password is a Worker secret (`ADMIN_PASSWORD`), set by the owner with `npx wrangler secret put ADMIN_PASSWORD`. It is never written in the repository or in a chat.
- Staff are the owner (staff password) or a Google account the owner has made Admin in the staff panel.
- Google sign-in uses only the public Client ID in `worker/wrangler.jsonc`.

## Testing on a computer

- Site: `node worker/serve-site.cjs`, then http://localhost:4173 (the backend accepts only this local address).
- Backend: `npx wrangler dev --port 8787` in `worker/`. The site uses it automatically when opened on localhost.
- A new computer has an empty local database: run each `worker/schema*.sql` with `npx wrangler d1 execute halfmoon-bookings --local --file <file>`.
- Local settings live in `worker/.dev.vars` (not in the repository). Create it with `ADMIN_PASSWORD=<any test value>` and the `GOOGLE_CLIENT_ID` from `wrangler.jsonc`.
- Do not send test requests on the live site without the owner's say-so: they appear on the public calendar.

## Only on the first computer

The Cloudflare login for `wrangler`, `worker/.dev.vars`, the local test database, and the earlier chat history. None of these are needed to edit and publish the site; the Cloudflare login is needed to deploy the backend.

## Open items (as of 26 December 2026)

- **Email alert to the CEO:** built and deployed. Each new date request is emailed to tripical@halfmoonfestival.com through Cloudflare Email Sending (`ALERT` binding in `wrangler.jsonc`, `notify()` in the Worker). The sending domain is set up. The address was added under Email Routing → Destination addresses and was still **Pending**: the alert sends nothing until the link in Cloudflare's verification email is clicked. Then test with one request on the live site and delete it in the staff panel.
- **WhatsApp alert:** not built. The free service considered (CallMeBot) was not taking sign-ups and is for personal use. The official route is Meta's WhatsApp Business Platform, which needs a Meta business account, a sender number not used in the WhatsApp app, and an approved template. The owner has not decided.
- No live account has the Admin role yet (owner: sign in with Google, open `/staff`, enter the staff password, hold "Hold to make admin").
- Not checked on a real phone; translations not reviewed by native speakers.
- Wanted from the owner when available: Beach Club capacity and prices, technical rider PDFs, a sharper drone photo, a better beach map.
