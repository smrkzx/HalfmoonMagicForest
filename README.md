# Halfmoon Magic Forest — 2027 Venue Rental Deck

The public venue rental deck for Halfmoon Magic Forest and Harmony Beach Club, Koh Phangan.

Live: https://smrkzx.github.io/HalfmoonMagicForest/

A plain static site: `index.html`, `deck.css`, `deck.js`, photos in `img/`, fonts in `fonts/`.
`sw.js` saves the whole deck on a visitor's first visit so the same link opens without internet.
When you change a file listed in `sw.js`, bump the `CACHE` name there (`venue-deck-v1` → `v2`)
so returning visitors get the new version.
