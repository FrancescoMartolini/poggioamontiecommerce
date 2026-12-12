# Poggio a’ Monti

Next.js 16 (App Router) on Cloudflare Workers (OpenNext) + Cloudflare D1.

    npm install
    npm run db:migrate:local   # creates the tables in the local D1 (.wrangler/state)
    npm run db:seed:local      # loads the catalogue from data/products.mjs
    npm run dev

Without the D1 binding (e.g. outside the Workers tooling) the site runs read-only on the sample data in `data/products.mjs`.

Done: home, story, shop (filters), product page (size picker), cart (saved in the browser), activities, contacts, `GET /api/products`.
Next: checkout with Stripe (prices re-checked on the server), orders, emails, admin, IT/EN.

## Deploy on Cloudflare (Workers, via OpenNext)

    npm run preview     # build + run locally in the Workers runtime (secrets in .dev.vars)
    npm run deploy      # build + publish (first time: `npx wrangler login`)

Automatic deploys: `.github/workflows/deploy.yml` publishes on every push to `main`.
Add the repo secrets `CLOUDFLARE_API_TOKEN` (template "Edit Cloudflare Workers") and `CLOUDFLARE_ACCOUNT_ID`.
Alternative without GitHub Actions: Cloudflare dashboard > Workers Builds, build command
`npx opennextjs-cloudflare build`, deploy command `npx wrangler deploy`.

## Database (Cloudflare D1)

One-time setup:

    npx wrangler d1 create poggioamonti     # paste the printed database_id into wrangler.jsonc
    npm run db:migrate                      # creates the tables (migrations/*.sql)
    npm run db:seed                         # loads the catalogue

- Schema changes: add a new file `migrations/0002_....sql` and run `npm run db:migrate` (and `:local`).
- `db:seed` only adds products that are not there yet, so admin edits (prices, stock, photos) are kept.
  To replace them with the values in `data/products.mjs`: `node scripts/seed.mjs --overwrite` then
  `npx wrangler d1 execute poggioamonti --remote --file=.wrangler/seed.sql`.
- Look at the data: `npx wrangler d1 execute poggioamonti --remote --command "SELECT id, status, total, created_at FROM orders ORDER BY created_at DESC LIMIT 20"`.
- Backups: D1 Time Travel restores to any minute of the last 30 days (`npx wrangler d1 time-travel`);
  `npx wrangler d1 export poggioamonti --remote --output=backup.sql` for a file copy.

## Checkout (Stripe)

`/api/checkout` rebuilds the order from the catalogue (prices from the browser are ignored) and redirects to Stripe Checkout.
`/api/webhooks/stripe` marks the order as paid in D1. In the Stripe dashboard add a webhook for
`checkout.session.completed` pointing to `https://YOUR-DOMAIN/api/webhooks/stripe`, then:

    npx wrangler secret put STRIPE_SECRET_KEY
    npx wrangler secret put STRIPE_WEBHOOK_SECRET

Local test: `stripe listen --forward-to localhost:3000/api/webhooks/stripe` and use the test card 4242 4242 4242 4242.
Shipping: set `SHIPPING_FLAT_CENTS` for a flat fee, otherwise the farm confirms the cost after the order.

## Checkout (Nexi XPay)

If `NEXI_API_KEY` is set the checkout uses Nexi (Hosted Payment Page); otherwise Stripe. `PAYMENT_PROVIDER=nexi|stripe` forces one.

1. In the Nexi back office (XPay) create an **API key** and copy it. This integration needs the new API-key XPay (Phoenix), not the old MAC-based "XPay Web".
2. Local: put `NEXI_API_KEY` and `NEXI_ENV=test` in `.env.local` / `.dev.vars`. Use the sandbox key with sandbox test cards from the Nexi developer portal.
3. Cloudflare: `npx wrangler secret put NEXI_API_KEY`, and set `NEXI_ENV=live` (a plain variable) only when you go to production with the production key.
4. The customer fills in the delivery form on the cart page, is sent to Nexi's payment page and returns to `/checkout/success?order=…`. The success page never trusts the return URL: it asks Nexi for the real status. Nexi also calls `/api/webhooks/nexi`, which re-checks the order with Nexi before marking it paid.
5. Shipping: `SHIPPING_FLAT_CENTS` (e.g. 900) is added to the Nexi amount; countries come from `SHIP_COUNTRIES`.

Prices are always rebuilt on the server from the catalogue.

## Customer feedback and Google reviews

- **Stars and "New" badge** in the shop: set them per product in the admin ("Mark as New", average rating 0-5, number of reviews). Stars show only when there is at least one review. They need migration `0002_feedback.sql`: run `npm run db:migrate` (remote) once.
- **Google reviews** on the Contacts page: the button always works (`GOOGLE_REVIEWS_URL` changes its link). To also show the average and up to 3 quotes set the secret `GOOGLE_PLACES_API_KEY` (Places API New) and `GOOGLE_PLACE_ID`.

## Admin, languages, legal

- `/admin`: set `ADMIN_PASSWORD` and `SESSION_SECRET` (a long random string). Orders (mark paid / shipped) and products (price, stock, photo, descriptions). Needs the D1 database.
- Languages: EN/IT, chosen with the EN/IT button (cookie `lang`). UI texts live in `lib/dict.js`. Product descriptions: EN in `desc`, IT in `descIt` (edit them in the admin).
- Product photos: put files in `public/images/products/` and set `/images/products/NAME.jpg` in the admin.
- Legal pages: `data/legal.js` (templates with [PLACEHOLDERS], to be reviewed by a lawyer).

## Checking the database on Cloudflare

1. Local: copy `.dev.vars.example` to `.dev.vars`, set `HEALTH_TOKEN`, run `npm run preview`.
2. `curl -H "x-health-token: YOUR_TOKEN" http://localhost:8787/api/health` : expect `"ok": true` with select, products, orders.
3. Online: `npx wrangler secret put HEALTH_TOKEN`, `npm run deploy`, repeat the curl on the workers.dev URL.
4. Remove `HEALTH_TOKEN` when done (`npx wrangler secret delete HEALTH_TOKEN`): the endpoint then returns 404.
