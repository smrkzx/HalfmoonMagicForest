# Halfmoon Magic Forest — working notes

Venue-rental website for Halfmoon Magic Forest and Harmony Beach Club, Koh Phangan.
Live at https://halfmoonmagicforest.app. This repository is the whole project; pushing to `main` publishes the site (GitHub Pages).

These notes exist so work can continue from another computer. Nothing secret belongs in this file or this repository: it is public.

## Starting on another computer

1. Install Git and Node.js (version 20 or newer), then sign in to GitHub as the owner of this repository.
2. `git clone https://github.com/smrkzx/HalfmoonMagicForest.git`, and open that folder in Claude Code. A new chat there reads this file and can carry on; it does not have the earlier chat history.
3. Editing and publishing the site needs nothing else: change files, bump the version (see the rules below), commit, `git push`. The site updates in about a minute.
4. Only for backend changes: in `worker/`, run `npm install`, then `npx wrangler login` with the owner's Cloudflare account.

Everything published so far is in this repository, and the live backend matches `worker/src/index.js` on `main`.

## What is where

- `index.html`, `site.css`, `site.js`, `rays.js` — the one-page site. `staff.js` is the staff panel, loaded on demand (`/#staff`, `/staff`, footer link).
- `lang/*.json` — 13 languages. English and Thai are written inline in `index.html` (`<span class="t-en" data-i="N">` + `<span class="t-th">`); `html[N]` in each language file translates span `N`. Short interface texts use `data-book="key"`: English and Thai in `BOOK_TEXT` in `site.js`, other languages in `misc.book` of each language file.
- `sw.js` — offline copy of the site.
- `worker/` — the booking backend: a Cloudflare Worker (`worker/src/index.js`) with a D1 database, served at `api.halfmoonmagicforest.app`. `worker/schema*.sql` are the database steps, in order.
- `privacy.html` — keep it in step with what the form collects.

## How a date request works (so changes keep it whole)

1. The visitor fills the enquiry form. Name, date, industry experience, largest event run and portfolio are required; the message preview builds itself from the answers.
2. They send that message to Jao (Founder) by WhatsApp or email with the send buttons. The site cannot tell whether they did.
3. Signed-in visitors (Google sign-in) see the booking box: they tick "I have sent my message", press "Request this date", read the notice (no message to Jao means the booking will most likely be rejected or deleted) and hold the confirm button for 2 seconds. Only then is the request sent.
4. The date turns yellow ("Booked · unconfirmed") on the public calendar. Staff confirm it (red) or delete it in the staff panel.
5. A date that is yellow or red cannot be requested again: the form, the calendar card and the backend all refuse it, for picked dates, overlapping ranges and dates typed in English.
6. Limits: 5 requests per hour per account. Admin accounts are not limited.

## Rules for every change

- **Version bump on every publish:** the same number in `CACHE` in `sw.js` (`venue-deck-vN`), in `?v=N` on `site.css`, `site.js` and `rays.js` in `index.html`, and in `staff.js?v=N` inside `openStaff` in `site.js`. Read the current number from `sw.js`. Without it, visitors get a new page with an old script.
- A replaced image needs a new file name, or browsers keep the old copy. Also rename it in `AR` and the photo list in `site.js`, and in `ASSETS` in `sw.js`.
- New photos come from https://www.halfmoonfestival.com and should be from 2025 or later (owner's request, 26 December 2026). Only use a photo for a named venue when the place is certain: beach club photos carry the Harmony mark, Magic Forest photos the Halfmoon mark.
- The site promotes the **venue**, not the festival. Say "Magic Forest", never "jungle".
- Do not invent facts: no made-up bookings, quotes, capacities or prices.
- Every text shown to visitors needs all 15 languages. New translations have not been checked by native speakers.
- Keep it easy for older and non-technical visitors: large buttons, plain words, one step at a time.
- Photos show whole, with no cropping and no blurred bands; only the equal-size tile grids trim edges.
- A spot that shows several photos is a carousel: put `data-carousel` on its `.frame` and list every photo as an `img.photo` inside it, in the order to show. `site.js` adds the arrows, bars and swipe; it moves only when the visitor asks. A carousel keeps one shape (3:2) and trims photo edges to fit, so the page does not jump as photos change (owner's request, 26 December 2026); pressing a photo opens it whole. All photos of one spot share the caption under it. The 2027 poster popup uses the same carousel (`.poster-set`).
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
- The owner's Google account has the Admin role on the live site (shield button in the header opens the staff panel). To make another account Admin: staff panel → hold "Hold to make admin" on that account.
- Test requests made on the live site stay on the public calendar until deleted in the staff panel. Check the calendar for leftover test dates.
- The tick box and request flow were seen working on the owner's phone; the hold-to-confirm notice (version 57) and the booked-date message have not been tried on a real phone. Translations not reviewed by native speakers.
- Photos still on the site that halfmoonfestival.com added before 2025: `past_lasers` (2024, kept by the owner as first photo of its carousel), `beach_lounge_day` (2023, same), `beach_night_guests` (2023), `gfloor_bamboo` (2024, no newer G-Floor photo found). Not on the festival site, so undated: `the_cave`, `gfloor_lasers`, `prime_canopy`, `prime_vip`, `beach_fire_show`, the drone and aerial photos, `security`.
- **Green Room** (Harmony Beach Club, section `#green-room`, added 26 December 2026): the owner's description is: good for weddings, birthdays, dinners and similar small events; a small party of 5 to 50 people; an exclusive area with beach access and a Koh Samui view. One photo. Three photos from the owner: `green_room_sunset` (plain bands cut off top and bottom), `green_room_dinner` (a group of guests), and `green_room`, the owner's Christmas dinner poster with the words cropped away, so it is small (576×650). Hours from the owner: midday to midnight (12:00–00:00). Price from the owner: minimum spend from 50,000 THB. Each language also shows a rough amount in its own currency (English US dollars, Arabic UAE dirhams, Portuguese Brazilian reais), written as fixed text from the exchange rates of 26 December 2026: refresh these in `html[244]` of each language file when rates move much. Wanted: a larger photo without text.
- **Sunrise Deck** (Harmony Beach Club, section `#sunrise-deck`, added 26 December 2026): the owner's description is: near the pool; good for wellness, activities and similar; not the best for parties. Recommended for 5 to 30 guests (owner). Eight photos from the owner (`sunrise_*`), plus two the owner picked from the 2026 event photos; overlay words and logos were cut away by cropping. Hours and price were not given. Wanted: hours, price.
- **Beach map** (26 December 2026): the Harmony Beach Club map is the owner's aerial photo `img/beach_aerial_map.jpg` with the Sunrise Deck (orange) and the Green Room (green) outlined, traced from the owner's marked copy. `BEACH_AREAS` and `beachMapSvg()` in `site.js` draw it in the zone map (Beach Club tab) and in the enquiry form's area card. The older drawn plan `img/harmony_beach_map.svg` (parking, entry, toilets, kitchen, DJ booth) is still in the repository but no longer shown.
- Wanted from the owner when available: Beach Club capacity and prices, technical rider PDFs, a sharper drone photo, a better beach map.
