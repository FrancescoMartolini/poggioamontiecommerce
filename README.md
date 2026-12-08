# Poggio a’ Monti

Next.js 16 (App Router) + MongoDB (Mongoose).

    npm install
    npm run dev          # works right away on the sample data in data/products.mjs

With MongoDB: copy `.env.example` to `.env.local`, set `MONGODB_URI`, then `npm run seed`.

Done: home, story, shop (filters), product page (size picker), cart (saved in the browser), activities, contacts, `GET /api/products`.
Next: checkout with Stripe (prices re-checked on the server), orders, emails, admin, IT/EN.

## Deploy on Cloudflare (Workers, via OpenNext)

    npm run preview     # build + run locally in the Workers runtime (put MONGODB_URI in .dev.vars)
    npm run deploy      # build + publish (first time: `npx wrangler login`)

Automatic deploys: `.github/workflows/deploy.yml` publishes on every push to `main`.
Add the repo secrets `CLOUDFLARE_API_TOKEN` (template "Edit Cloudflare Workers") and `CLOUDFLARE_ACCOUNT_ID`.
Set the database secret once: `npx wrangler secret put MONGODB_URI`.
Alternative without GitHub Actions: Cloudflare dashboard > Workers Builds, build command
`npx opennextjs-cloudflare build`, deploy command `npx wrangler deploy`.

Note: the MongoDB driver is not officially supported on Workers. Test with your Atlas URI on a
preview deploy before going live. Without MONGODB_URI the site runs on the sample data.

## Checkout (Stripe)

`/api/checkout` rebuilds the order from the catalogue (prices from the browser are ignored) and redirects to Stripe Checkout.
`/api/webhooks/stripe` marks the order as paid in MongoDB. In the Stripe dashboard add a webhook for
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

## Admin, languages, legal

- `/admin`: set `ADMIN_PASSWORD` and `SESSION_SECRET` (a long random string). Orders (mark paid / shipped) and products (price, stock, photo, descriptions). Needs `MONGODB_URI`.
- Languages: EN/IT, chosen with the EN/IT button (cookie `lang`). UI texts live in `lib/dict.js`. Product descriptions: EN in `desc`, IT in `descIt` (edit them in the admin).
- Product photos: put files in `public/images/products/` and set `/images/products/NAME.jpg` in the admin.
- Legal pages: `data/legal.js` (templates with [PLACEHOLDERS], to be reviewed by a lawyer).

## Testing MongoDB on Cloudflare

1. Atlas: Database Access > create a user. Network Access > allow `0.0.0.0/0` (Workers have no fixed IP).
   Use the standard `mongodb://host1,host2,host3/db?ssl=true&replicaSet=...&authSource=admin` string, not `mongodb+srv://`.
2. Local: copy `.dev.vars.example` to `.dev.vars`, fill `MONGODB_URI` and `HEALTH_TOKEN`, run `npm run preview`.
3. `curl -H "x-health-token: YOUR_TOKEN" http://localhost:8787/api/health` : expect `"ok": true` with connect, ping, write, read, delete.
4. Online: `npx wrangler secret put MONGODB_URI` and `... HEALTH_TOKEN`, `npm run deploy`, repeat the curl on the workers.dev URL.
5. Remove `HEALTH_TOKEN` when done (`npx wrangler secret delete HEALTH_TOKEN`): the endpoint then returns 404.
