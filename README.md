# Tarot Psychic — Ethereal Rebuild

A static, English-language Tarot experience built with vanilla HTML, CSS, and JavaScript. It is designed for GitHub Pages and reuses the original 78 card images supplied with the project.

## Pages
- `index.html` — landing page and daily card
- `reading.html` — choose a one-, three-, five-card, or Celtic Cross spread
- `result.html` — view and copy the current reading
- `library.html` — browse and search all 78 cards
- `history.html` — revisit or delete saved readings

## Run locally
Open `index.html` in a browser, or serve the folder with any static HTTP server. No build step is required.

## Deploy to GitHub Pages
1. Upload the contents of this folder to the repository root (not the containing ZIP folder).
2. In GitHub, open **Settings → Pages**.
3. Set the source to **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. Wait for the Pages deployment to finish.

## Storage and privacy
Readings are stored in the browser's `localStorage` on the device where they were created. Clearing browser site data will remove them. No account or server is used.

## Notes
- The original card artwork is copied into `assets/images/`.
- The current interpretations are reflective prompts, not predictive or professional advice.
- AI interpretation is intentionally not wired to a client-side API key. A secure server-side endpoint should be added before integrating an AI provider.
