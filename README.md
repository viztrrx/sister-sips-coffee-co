# Sister Sips Coffee Co. website

The website for a small coffee shop in Lehigh Acres, Florida: https://sister-sips-coffee.viztrrx.workers.dev

It is one page in plain HTML, CSS and JavaScript. The site is in `public/`, and a small Cloudflare Worker in `server/` counts visits.

## Making changes

Almost everything is in `public/menu.js`:

- **Prices, drinks, add-ons:** edit `DRINKS` and `EXTRAS`. Delete a drink and it disappears from the menu, the hero and the craving picker. When the last holiday drink is gone, the Holiday tab hides itself.
- **Hours:** edit `SHOP.hours`. The "Open now" line and the table both follow it, in Florida time.
- **Valentine's launch date:** `SHOP.valentinesStart`. The wording switches from "arrives" to "here now" on that day. Remove the tab in `index.html` when the season ends.
- **Order window:** `SHOP.payments`, `SHOP.orderDays` (how many open days ahead people can pick) and `SHOP.orderStep` (minutes between times). Days and times come from `SHOP.hours`.
- **Barista slideshow:** `BARISTA_PHOTOS`. Put the photo in `public/photos` (upright, 3:4 looks best), then add its file name and a short description. The first photo is also in `index.html`.
- **Reviews:** `REVIEWS`. One longer quote and a few short ones, without names.

If hours change, also update the copy near the top of `public/index.html` that search engines read (`openingHoursSpecification`).

## How ordering works

Customers build an order on the site, choose pickup or delivery and a time, then copy a ready-made message and paste it into an Instagram chat with the shop. The site takes no payment and never receives the order: it is kept in the customer's own browser until they clear it. The shop replies to confirm the time, the pickup address and any delivery fee.

These orders do not count against Hotplate's stock limits, so keep an eye on both.

## Publishing

The site runs as its own Cloudflare Worker named `sister-sips-coffee`. Every change to the `main` branch goes live by itself within a few minutes. Cloudflare is connected to this repository for that (Workers & Pages, `sister-sips-coffee`, Settings, Builds). Other branches are not published.

To publish from a computer instead, run this from this folder:

```bash
npx wrangler deploy
```

If it says you are not logged in, run `npx wrangler login` first. Only the `public` folder and the Worker are published. Push the same change to `main` too, or the next automatic publish will undo it.

## Seeing your visitors

Open `/stats` on the site (for example `https://sister-sips-coffee.viztrrx.workers.dev/stats`). When the browser asks, leave the user name blank and enter the password. It shows who is on the site now, totals, and the last 50 visits, and refreshes every 10 seconds.

- **Set or change the password** (10 characters or more) by running this from this folder, then typing it when asked. It is stored in Cloudflare, not in these files:

  ```bash
  npx wrangler secret put STATS_PASSWORD
  ```

- **Know when one person opened it:** send them a link ending in `?from=name`, such as `/?from=owner`. Their visit shows that name.
- **What is kept:** when they opened the site and when they left, how long it was on their screen, a rough location, the kind of device, and the site they came from. No cookies, names or IP addresses. Single visits are deleted after 90 days; the totals stay.
- **What it misses:** people whose browser blocks scripts, and your own browser once you have opened `/stats` (you can turn that back on there).

The code is in `server/` and `public/visits.js`.

## The tab icon

The latte in the browser tab is `public/icons/latte.svg`. `latte-48.png` and `latte-180.png` are the same drawing for older browsers and phone home screens, so replace all three together.

## Menu photos

The menu photos load from the shop's Hotplate account. If one is replaced or removed there, it goes missing here. To keep copies, save them in `public/photos` and update `photo()` in `menu.js` and `BANNER` in `app.js`, plus the two image links in `index.html`.

## Where the content came from (checked Dec 29, 2026)

- Drinks, prices, sizes, add-ons, hours and gift cards: the Hotplate store.
- Valentine's menu, banana pudding, hot cocoa and the barista introduction: Instagram posts.
- Reviews, ordering by message, payment options, delivery fee note: Instagram highlights.

## Preview on your computer

```bash
npm install
npm run dev
```

Then open http://localhost:8787.
