# Maison Belle demo
- Build: `node build.js` (no dependencies). Preview: open `dist/index.html`.
- Netlify: import the GitHub repo (settings come from netlify.toml), or drag `dist` onto Netlify Drop.
- New client: edit `src/config.js` (name, colours, photos, services, prices, hours, bookingUrl), update the page copy in `build.js`, rebuild.
- Real booking: set `bookingUrl` and every Book button points to it.
- Own photos: put them in `dist/images/` (or add a copy step) and use a path such as `images/hero.webp` as the photo ID.
- Before launch: check each photo and its licence, replace placeholders and demo wording, set `allowIndexing: true`.
