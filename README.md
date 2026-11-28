# Poggio a’ Monti

Next.js 14 (App Router) + MongoDB (Mongoose).

    npm install
    npm run dev          # works right away on the sample data in data/products.mjs

With MongoDB: copy `.env.example` to `.env.local`, set `MONGODB_URI`, then `npm run seed`.

Done: home, story, shop (filters), product page (size picker), cart (saved in the browser), activities, contacts, `GET /api/products`.
Next: checkout with Stripe (prices re-checked on the server), orders, emails, admin, IT/EN.
