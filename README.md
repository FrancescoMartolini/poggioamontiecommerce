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
