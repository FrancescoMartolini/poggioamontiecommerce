-- Poggio a' Monti: initial D1 schema. Apply with `npm run db:migrate` (remote) or `npm run db:migrate:local`.
-- Prices are euro cents. JSON columns hold the same shapes the app already uses.

CREATE TABLE products (
  slug        TEXT PRIMARY KEY,
  position    INTEGER NOT NULL DEFAULT 0,     -- display order in the shop
  name        TEXT NOT NULL,
  sub         TEXT,
  category    TEXT NOT NULL,
  description TEXT,                           -- EN (field `desc` in the app)
  desc_it     TEXT,                           -- IT (field `descIt` in the app)
  image       TEXT,
  variants    TEXT NOT NULL DEFAULT '[]',     -- JSON: [{ label, price, stock }]
  created_at  TEXT NOT NULL,
  updated_at  TEXT NOT NULL
);
CREATE INDEX products_category ON products (category, position);

CREATE TABLE orders (
  id          TEXT PRIMARY KEY,               -- UUID, sent to Stripe as metadata.orderId
  items       TEXT NOT NULL,                  -- JSON: [{ slug, name, label, price, qty }]
  total       INTEGER NOT NULL,
  status      TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'shipped', 'cancelled')),
  session_id  TEXT,
  email       TEXT,
  phone       TEXT,
  shipping    TEXT,                           -- JSON from Stripe: { name, address: {...} }
  created_at  TEXT NOT NULL,
  updated_at  TEXT NOT NULL
);
CREATE INDEX orders_created ON orders (created_at DESC);
