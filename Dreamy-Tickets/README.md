# DreamyTickets

A premium frontend-only ticket booking website (movies + IPL 2026), built with **HTML, CSS, and JavaScript only** — no frameworks.

## Run locally
Just open `index.html` in any modern browser. No build step.

For a local server (recommended for cleaner URLs):
```
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Pages
- `index.html` — Home with hero & featured content
- `movies.html` — 10 movies with genre filters
- `booking.html` — Seat selection + 3D theater preview
- `payment.html` — GPay / Debit / Credit (dummy, validated)
- `receipt.html` — Token + QR booking confirmation
- `ipl.html` — 10 teams + fixtures
- `reviews.html` — 25 customer reviews
- `signin.html`, `signup.html` — Auth (localStorage simulation)

## Tech
- Vanilla HTML/CSS/JS
- QR generated via api.qrserver.com (no library)
- Fonts via Google Fonts
- Posters via Unsplash CDN

