# Halfmoon Magic Forest — Venue Rental 2027

The public venue rental site for Halfmoon Magic Forest and Harmony Beach Club, Koh Phangan.

Live: https://smrkzx.github.io/HalfmoonMagicForest/

A plain static site: `index.html`, `site.css`, `site.js`, photos in `img/`, fonts in `fonts/`.
English and Thai text is written in `index.html`; the other thirteen languages are in `lang/*.json`
(one entry per English `<span class="t-en" data-i="N">`, in the same order).
`sw.js` saves the whole site on a visitor's first visit so the same link opens without internet.
When you change a file listed in `sw.js`, bump the `CACHE` name there (for example `venue-deck-v2` → `venue-deck-v3`)
so returning visitors get the new version.
