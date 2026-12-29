# Sister Sips Coffee Co. website

One-page site for a small coffee shop in Lehigh Acres, Florida. Plain HTML, CSS and JavaScript with no build step, served by the Cloudflare Worker `sister-sips-coffee`. `README.md` is the owner's guide: keep it correct when something it describes changes.

## Where things are

- `public/` is the website, and everything in it is public. `menu.js` holds the content (drinks, prices, hours, payments, reviews, slideshow photos), `app.js` the behavior, `styles.css` the look, `visits.js` the visit counter.
- `server/` is the Worker: it counts visits and serves the password-protected `/stats` page (`stats.html`).
- `wrangler.jsonc` is the Cloudflare setup. Keep the Worker name, the `VISITS` binding and the existing migration as they are, or the visit history is lost.

## Rules

- This repository is public. Never commit passwords, tokens, phone numbers, home or pickup addresses, or personal emails. The stats password is a Cloudflare secret, `STATS_PASSWORD`.
- Prices, hours, menu items and customer quotes must be real. If one isn't known, ask; don't make it up. Hot cocoa and the Valentine's drinks have no prices yet, so they can't be added to an order.
- The site takes no payments. Orders are a message the customer sends on Instagram.
- Changing hours means editing `SHOP.hours` in `menu.js` and `openingHoursSpecification` in `index.html`.
- Keep the look: colors and fonts are the variables at the top of `styles.css`. It has to work at 320 px wide, by keyboard, and with reduced motion.
- Write for customers in short, plain, friendly sentences.

## Checking and publishing

- `npm install`, then `npm run check` before every commit. `npm run dev` runs the site locally; add `--var STATS_PASSWORD:any-test-value` after `--` to open `/stats`.
- **A push to `main` goes live by itself** (Cloudflare Workers Builds). Work on a branch, and merge only when the person has said to publish. The build shows up as a check on the commit; confirm it passed, then look at the live site.
- `npm run deploy` publishes by hand and needs a Cloudflare login, so it normally isn't available in a cloud session.
